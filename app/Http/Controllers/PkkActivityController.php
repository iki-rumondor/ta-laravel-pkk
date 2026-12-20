<?php

namespace App\Http\Controllers;

use App\Http\Requests\AttendPkkActivityRequest;
use App\Http\Requests\StorePkkActivityRequest;
use App\Models\PkkActivity;
use App\Models\PkkActivityAttendance;
use App\Services\FileStorageService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class PkkActivityController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
        if ($user && $user->isWarga()) {
            return redirect()->route('marketplace.index')->with('error', 'Akses Agenda & Presensi PKK khusus untuk Kader PKK Desa.');
        }

        $pokjaFilter = $request->query('pokja', 'semua');
        $tabFilter = $request->query('tab', 'all'); // 'all', 'unattended', 'attended'
        $search = $request->query('search');

        $userId = $user->id;

        // Count total activities that logged-in kader hasn't attended yet
        $unattendedCount = PkkActivity::query()
            ->whereDoesntHave('attendances', function ($q) use ($userId) {
                $q->where('user_id', $userId);
            })
            ->count();

        $activitiesQuery = PkkActivity::query()
            ->with(['createdUser', 'attendances' => function ($q) use ($userId) {
                $q->where('user_id', $userId);
            }])
            ->when($pokjaFilter && $pokjaFilter !== 'semua', function ($q) use ($pokjaFilter) {
                $q->where('pokja_type', $pokjaFilter);
            })
            ->when($search, function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('location', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            });

        if ($tabFilter === 'unattended') {
            $activitiesQuery->whereDoesntHave('attendances', function ($q) use ($userId) {
                $q->where('user_id', $userId);
            });
        } elseif ($tabFilter === 'attended') {
            $activitiesQuery->whereHas('attendances', function ($q) use ($userId) {
                $q->where('user_id', $userId);
            });
        }

        $activities = $activitiesQuery
            ->latest('start_time')
            ->paginate(10)
            ->withQueryString();

        // Map activities to include my_attendance object
        $activities->getCollection()->transform(function ($act) {
            $myAtt = $act->attendances->first();
            $act->my_attendance = $myAtt;
            $act->has_attended = !is_null($myAtt);
            unset($act->attendances);
            return $act;
        });

        return Inertia::render('PkkActivities/Index', [
            'activities' => $activities,
            'unattendedCount' => $unattendedCount,
            'filters' => [
                'pokja' => $pokjaFilter,
                'tab' => $tabFilter,
                'search' => $search ?? '',
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('PkkActivities/Create');
    }

    public function store(StorePkkActivityRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['created_user_id'] = Auth::id();

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('activities', 'public');
            $validated['cover_image'] = '/storage/' . $path;
        }

        PkkActivity::create($validated);

        return redirect()->route('kader.activities.index')->with('success', 'Agenda kegiatan PKK berhasil dibuat.');
    }

    public function show(PkkActivity $pkkActivity): Response
    {
        $userId = Auth::id();

        // Load only the logged in user's attendance for privacy
        $pkkActivity->load([
            'createdUser',
            'attendances' => function ($q) use ($userId) {
                $q->where('user_id', $userId);
            },
        ]);

        $myAttendance = $pkkActivity->attendances->first();
        $pkkActivity->my_attendance = $myAttendance;
        $pkkActivity->has_attended = !is_null($myAttendance);
        unset($pkkActivity->attendances);

        return Inertia::render('PkkActivities/Show', [
            'activity' => $pkkActivity,
        ]);
    }

    public function attendForm(PkkActivity $pkkActivity): Response|RedirectResponse
    {
        if ($redirect = $this->guardAttendanceWindow($pkkActivity, Auth::id(), 'Anda sudah melakukan presensi pada kegiatan ini.')) {
            return $redirect;
        }

        return Inertia::render('PkkActivities/Attend', [
            'activity' => $pkkActivity,
        ]);
    }

    public function attend(
        AttendPkkActivityRequest $request,
        PkkActivity $pkkActivity,
        FileStorageService $storageService
    ): RedirectResponse {
        $userId = Auth::id();

        if ($redirect = $this->guardAttendanceWindow($pkkActivity, $userId, 'Anda sudah mengunggah presensi sebelumnya.')) {
            return $redirect;
        }

        $validated = $request->validated();
        $imagePath = $storageService->upload($request->file('attendance_image'), 'attendances');

        PkkActivityAttendance::create([
            'activity_id' => $pkkActivity->id,
            'user_id' => $userId,
            'attendance_image' => $imagePath,
            'is_accept' => false,
            'notes' => $validated['notes'] ?? null,
        ]);

        return redirect()->route('kader.activities.show', $pkkActivity->uuid)
            ->with('success', 'Presensi berhasil dikirim untuk diverifikasi oleh Admin.');
    }

    /**
     * Ensure attendance can only be submitted while the activity is active and not yet attended.
     */
    private function guardAttendanceWindow(PkkActivity $pkkActivity, int $userId, string $alreadyAttendedMessage): ?RedirectResponse
    {
        if ($pkkActivity->is_not_started) {
            return redirect()->route('kader.activities.show', $pkkActivity->uuid)
                ->with('error', 'Kegiatan belum dimulai. Presensi hanya dapat dilakukan setelah waktu mulai kegiatan.');
        }

        if ($pkkActivity->is_expired) {
            return redirect()->route('kader.activities.show', $pkkActivity->uuid)
                ->with('error', 'Batas waktu pengunggahan presensi untuk kegiatan ini telah berakhir.');
        }

        $alreadyAttended = PkkActivityAttendance::where('activity_id', $pkkActivity->id)
            ->where('user_id', $userId)
            ->exists();

        if ($alreadyAttended) {
            return redirect()->route('kader.activities.show', $pkkActivity->uuid)
                ->with('info', $alreadyAttendedMessage);
        }

        return null;
    }

    public function approveAttendance(PkkActivityAttendance $attendance): RedirectResponse
    {
        $attendance->update(['is_accept' => true]);
        return back()->with('success', 'Presensi kader berhasil disetujui.');
    }

    /**
     * Public index view for unauthenticated visitors & citizens.
     */
    public function publicIndex(Request $request): Response
    {
        $pokjaFilter = $request->query('pokja', 'semua');
        $search = $request->query('search');

        $activities = PkkActivity::query()
            ->with(['createdUser'])
            ->when($pokjaFilter && $pokjaFilter !== 'semua', function ($q) use ($pokjaFilter) {
                $q->where('pokja_type', $pokjaFilter);
            })
            ->when($search, function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('location', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->latest('start_time')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('PkkActivities/PublicIndex', [
            'activities' => $activities,
            'filters' => [
                'pokja' => $pokjaFilter,
                'search' => $search ?? '',
            ],
        ]);
    }

    /**
     * Public show view for activity details without attendance data.
     */
    public function publicShow(PkkActivity $pkkActivity): Response
    {
        $pkkActivity->load(['createdUser']);

        return Inertia::render('PkkActivities/PublicShow', [
            'activity' => $pkkActivity,
        ]);
    }
}

