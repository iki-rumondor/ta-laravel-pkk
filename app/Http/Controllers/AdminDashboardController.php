<?php

namespace App\Http\Controllers;

use App\Enums\RoleEnum;
use App\Http\Requests\StorePkkActivityRequest;
use App\Models\PkkActivity;
use App\Models\PkkActivityAttendance;
use App\Models\ProductTransaction;
use App\Models\Shop;
use App\Models\User;
use App\Services\ProductTransactionService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(): Response
    {
        $totalActivities = PkkActivity::count();
        $totalShops = Shop::count();
        $unverifiedShops = Shop::where('is_verified', false)->count();
        $totalTransactions = ProductTransaction::count();
        $pendingAttendances = PkkActivityAttendance::where('is_accept', false)->count();

        return Inertia::render('Admin/Dashboard', [
            'metrics' => [
                'totalActivities' => $totalActivities,
                'totalShops' => $totalShops,
                'unverifiedShops' => $unverifiedShops,
                'totalTransactions' => $totalTransactions,
                'pendingAttendances' => $pendingAttendances,
            ],
        ]);
    }

    public function transactionsIndex(Request $request, ProductTransactionService $service): Response
    {
        $service->sweepExpiredTransactions();

        $tabFilter = $request->query('tab', 'all');

        $transactions = ProductTransaction::query()
            ->with(['product.shop', 'user'])
            ->when($tabFilter === 'verify_payment', function ($q) {
                $q->where('status', 'payment_submitted');
            })
            ->when($tabFilter === 'ready_delivery', function ($q) {
                $q->where('status', 'paid_to_admin');
            })
            ->when($tabFilter === 'refund_pending', function ($q) {
                $q->where('status', 'refund_pending');
            })
            ->when($tabFilter === 'disburse_pending', function ($q) {
                $q->where('status', 'delivered');
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $counts = [
            'verify_payment' => ProductTransaction::where('status', 'payment_submitted')->count(),
            'ready_delivery' => ProductTransaction::where('status', 'paid_to_admin')->count(),
            'refund_pending' => ProductTransaction::where('status', 'refund_pending')->count(),
            'disburse_pending' => ProductTransaction::where('status', 'delivered')->count(),
            'all' => ProductTransaction::count(),
        ];

        return Inertia::render('Admin/Transactions/Index', [
            'transactions' => $transactions,
            'currentTab' => $tabFilter,
            'counts' => $counts,
        ]);
    }

    public function kadersIndex(Request $request): Response
    {
        $kaders = User::query()
            ->where('role', RoleEnum::KADER->value)
            ->with('shop')
            ->latest()
            ->paginate(10);

        return Inertia::render('Admin/Kaders/Index', [
            'kaders' => $kaders,
        ]);
    }

    public function kaderStore(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:50', 'unique:users,username'],
            'password' => ['required', 'string', 'min:6'],
            'phone_number' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:500'],
            'shop_name' => ['nullable', 'string', 'max:255'],
            'pokja_category' => ['nullable', 'string'],
        ]);

        $user = User::create([
            'uuid' => (string) Str::uuid(),
            'name' => $validated['name'],
            'username' => strtolower($validated['username']),
            'password' => Hash::make($validated['password']),
            'role' => RoleEnum::KADER->value,
            'active' => true,
            'phone_number' => $validated['phone_number'] ?? null,
            'address' => $validated['address'] ?? null,
        ]);

        $shop = $user->getOrCreateShop();
        if ($shop) {
            $shop->update([
                'name' => $validated['shop_name'] ?: ('Toko UP2K - ' . $validated['name']),
                'pokja_category' => $validated['pokja_category'] ?: PokjaTypeEnum::POKJA_2->value,
                'phone_number' => $validated['phone_number'] ?? $shop->phone_number,
                'address' => $validated['address'] ?? $shop->address,
                'is_verified' => true,
            ]);
        }

        return redirect()->route('admin.kaders.index')->with('success', "Akun Kader PKK '{$validated['name']}' berhasil mendaftar.");
    }

    public function kaderUpdate(Request $request, User $kader): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:50', 'unique:users,username,' . $kader->id],
            'password' => ['nullable', 'string', 'min:6'],
            'phone_number' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:500'],
            'shop_name' => ['nullable', 'string', 'max:255'],
            'pokja_category' => ['nullable', 'string'],
        ]);

        $updateData = [
            'name' => $validated['name'],
            'username' => strtolower($validated['username']),
            'phone_number' => $validated['phone_number'] ?? null,
            'address' => $validated['address'] ?? null,
        ];

        if (!empty($validated['password'])) {
            $updateData['password'] = Hash::make($validated['password']);
        }

        $kader->update($updateData);

        $shop = $kader->getOrCreateShop();
        if ($shop) {
            $shop->update([
                'name' => $validated['shop_name'] ?: ('Toko UP2K - ' . $validated['name']),
                'owner_name' => $validated['name'],
                'pokja_category' => $validated['pokja_category'] ?: PokjaTypeEnum::POKJA_2->value,
                'phone_number' => $validated['phone_number'] ?? $shop->phone_number,
                'address' => $validated['address'] ?? $shop->address,
                'is_verified' => true,
            ]);
        }

        return redirect()->route('admin.kaders.index')->with('success', "Data Kader PKK '{$validated['name']}' berhasil diperbarui.");
    }

    public function kaderDestroy(User $kader): RedirectResponse
    {
        // Safety check: verify if there are any related records attached to this Kader
        $hasShop = $kader->shop()->exists();
        $hasAttendances = $kader->attendances()->exists();
        $hasCreatedActivities = PkkActivity::where('created_user_id', $kader->id)->exists();
        $hasTransactions = $kader->transactions()->exists();

        $hasShopTransactions = false;
        if ($kader->shop) {
            $hasShopTransactions = ProductTransaction::whereHas('product', function ($q) use ($kader) {
                $q->where('shop_id', $kader->shop->id);
            })->exists();
        }

        if ($hasShop || $hasAttendances || $hasCreatedActivities || $hasTransactions || $hasShopTransactions) {
            $relatedReasons = [];
            if ($hasShop) $relatedReasons[] = 'Toko UP2K';
            if ($hasAttendances) $relatedReasons[] = 'Absensi Presensi Kegiatan';
            if ($hasCreatedActivities) $relatedReasons[] = 'Agenda Kegiatan PKK';
            if ($hasTransactions || $hasShopTransactions) $relatedReasons[] = 'Riwayat Transaksi';

            $reasonsText = implode(', ', $relatedReasons);
            return back()->with('error', "Gagal Menghapus: Kader PKK '{$kader->name}' masih memiliki data terikat ({$reasonsText}). Hapus atau pindahkan data terkait terlebih dahulu.");
        }

        $kader->delete();

        return redirect()->route('admin.kaders.index')->with('success', "Akun Kader PKK '{$kader->name}' berhasil dihapus.");
    }

    public function shopsIndex(): Response
    {
        $shops = Shop::query()
            ->with(['user', 'products'])
            ->latest()
            ->paginate(10);

        return Inertia::render('Admin/Shops/Index', [
            'shops' => $shops,
        ]);
    }

    public function verifyShop(Shop $shop): RedirectResponse
    {
        $shop->update(['is_verified' => true]);
        return back()->with('success', "Toko UP2K {$shop->name} berhasil diverifikasi.");
    }

    public function activitiesIndex(Request $request): Response
    {
        $pokjaFilter = $request->query('pokja', 'semua');
        $statusFilter = $request->query('status', 'semua'); // 'semua', 'berlangsung', 'selesai'
        $search = $request->query('search');

        $totalKadersCount = User::where('role', RoleEnum::KADER->value)->count();

        $activitiesQuery = PkkActivity::query()
            ->with(['createdUser', 'attendances'])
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

        if ($statusFilter === 'akan_datang') {
            $activitiesQuery->where('start_time', '>', now());
        } elseif ($statusFilter === 'berlangsung') {
            $activitiesQuery->where('start_time', '<=', now())
                ->where('end_time', '>=', now());
        } elseif ($statusFilter === 'selesai') {
            $activitiesQuery->where('end_time', '<', now());
        }

        $activities = $activitiesQuery
            ->latest('start_time')
            ->paginate(10)
            ->withQueryString();

        $activities->getCollection()->transform(function ($act) use ($totalKadersCount) {
            $act->total_kaders_count = $totalKadersCount;
            $act->attended_count = $act->attendances->count();
            $act->approved_count = $act->attendances->where('is_accept', true)->count();
            return $act;
        });

        return Inertia::render('Admin/Activities/Index', [
            'activities' => $activities,
            'totalKadersCount' => $totalKadersCount,
            'filters' => [
                'pokja' => $pokjaFilter,
                'status' => $statusFilter,
                'search' => $search ?? '',
            ],
        ]);
    }

    public function activityCreate(): Response
    {
        return Inertia::render('Admin/Activities/Create');
    }

    public function activityStore(StorePkkActivityRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['created_user_id'] = Auth::id();

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('activities', 'public');
            $validated['cover_image'] = '/storage/' . $path;
        }

        PkkActivity::create($validated);

        return redirect()->route('admin.activities.index')->with('success', 'Agenda kegiatan PKK berhasil dibuat & dipublikasikan di Blog Publik.');
    }

    public function activityShow(PkkActivity $pkkActivity): Response
    {
        $pkkActivity->load([
            'createdUser',
            'attendances.user',
        ]);

        $allKaders = User::where('role', RoleEnum::KADER->value)
            ->select(['id', 'name', 'username', 'phone_number', 'address'])
            ->orderBy('name')
            ->get();

        $attendancesMap = $pkkActivity->attendances->keyBy('user_id');

        $kaderAttendanceList = $allKaders->map(function ($kader) use ($attendancesMap) {
            $att = $attendancesMap->get($kader->id);
            return [
                'id' => $kader->id,
                'name' => $kader->name,
                'username' => $kader->username,
                'phone_number' => $kader->phone_number,
                'address' => $kader->address,
                'has_attended' => !is_null($att),
                'attendance' => $att ? [
                    'id' => $att->id,
                    'uuid' => $att->uuid,
                    'attendance_image' => $att->attendance_image,
                    'is_accept' => $att->is_accept,
                    'notes' => $att->notes,
                    'created_at' => $att->created_at?->toISOString(),
                ] : null,
            ];
        });

        return Inertia::render('Admin/Activities/Show', [
            'activity' => $pkkActivity,
            'kaderAttendanceList' => $kaderAttendanceList,
            'totalKadersCount' => $allKaders->count(),
            'attendedCount' => $pkkActivity->attendances->count(),
        ]);
    }

    public function approveAttendance(Request $request, string $key): RedirectResponse
    {
        $attendance = PkkActivityAttendance::where('uuid', $key)
            ->orWhere('id', $key)
            ->firstOrFail();

        $attendance->update(['is_accept' => true]);
        return back()->with('success', 'Presensi kader berhasil disetujui oleh Admin Desa.');
    }

    public function guideIndex(): Response
    {
        return Inertia::render('Admin/Guide/Index');
    }
}
