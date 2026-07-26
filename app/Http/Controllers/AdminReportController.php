<?php

namespace App\Http\Controllers;

use App\Enums\RoleEnum;
use App\Models\Category;
use App\Models\PkkActivity;
use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\Shop;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class AdminReportController extends Controller
{
    public function index(): Response
    {
        $shops = Shop::orderBy('name')->get(['id', 'name']);
        $categories = Category::orderBy('name')->get(['id', 'name']);

        return Inertia::render('Admin/Reports/Index', [
            'shops' => $shops,
            'categories' => $categories,
        ]);
    }

    public function activityAttendancePdf(Request $request)
    {
        $startDate = $request->query('start_date');
        $endDate = $request->query('end_date');

        $query = PkkActivity::withCount([
            'attendances',
            'attendances as verified_attendances_count' => fn($q) => $q->where('is_accept', true),
        ])->latest('activity_date');

        if ($startDate) {
            $query->whereDate('activity_date', '>=', $startDate);
        }
        if ($endDate) {
            $query->whereDate('activity_date', '<=', $endDate);
        }

        $activities = $query->get();
        $totalKadersCount = User::where('role', RoleEnum::KADER->value)->count();
        $totalActivities = $activities->count();
        $totalAttendances = $activities->sum('attendances_count');
        $possibleTotal = $totalActivities * max(1, $totalKadersCount);
        $attendancePercentage = $possibleTotal > 0 ? round(($totalAttendances / $possibleTotal) * 100, 1) : 0;

        $pdf = Pdf::loadView('pdf.activity_attendance', [
            'activities' => $activities,
            'totalKadersCount' => $totalKadersCount,
            'totalActivities' => $totalActivities,
            'totalAttendances' => $totalAttendances,
            'attendancePercentage' => $attendancePercentage,
            'startDate' => $startDate ? Carbon::parse($startDate)->format('d/m/Y') : null,
            'endDate' => $endDate ? Carbon::parse($endDate)->format('d/m/Y') : null,
        ])->setPaper('a4', 'portrait');

        return $pdf->stream('laporan-presensi-kader-pkk.pdf');
    }

    public function salesSummaryPdf(Request $request)
    {
        $startDate = $request->query('start_date');
        $endDate = $request->query('end_date');
        $shopId = $request->query('shop_id');
        $status = $request->query('status');

        $query = ProductTransaction::with(['product.shop', 'user'])->latest();

        if ($startDate) {
            $query->whereDate('created_at', '>=', $startDate);
        }
        if ($endDate) {
            $query->whereDate('created_at', '<=', $endDate);
        }
        if ($shopId) {
            $query->whereHas('product', fn($q) => $q->where('shop_id', $shopId));
        }
        if ($status) {
            $query->where('status', $status);
        }

        $transactions = $query->get();
        $totalOmset = $transactions->sum('total_revenue');
        $totalTransactions = $transactions->count();
        $totalVerifiedCount = $transactions->filter(fn($t) => in_array($t->status instanceof \UnitEnum ? $t->status->value : $t->status, ['completed', 'paid_to_admin', 'delivered', 'VERIFIED', 'PAID']))->count();

        $pdf = Pdf::loadView('pdf.sales_summary', [
            'transactions' => $transactions,
            'totalOmset' => $totalOmset,
            'totalTransactions' => $totalTransactions,
            'totalVerifiedCount' => $totalVerifiedCount,
            'startDate' => $startDate ? Carbon::parse($startDate)->format('d/m/Y') : null,
            'endDate' => $endDate ? Carbon::parse($endDate)->format('d/m/Y') : null,
        ])->setPaper('a4', 'portrait');

        return $pdf->stream('laporan-omset-penjualan-up2k.pdf');
    }

    public function kadersPdf(Request $request)
    {
        $kaders = User::where('role', RoleEnum::KADER->value)
            ->withCount('attendances')
            ->orderBy('name')
            ->get();

        $totalKaders = $kaders->count();
        $activeKadersCount = $kaders->where('attendances_count', '>', 0)->count();
        $kadersWithShopsCount = Shop::distinct('user_id')->count('user_id');

        $pdf = Pdf::loadView('pdf.kaders', [
            'kaders' => $kaders,
            'totalKaders' => $totalKaders,
            'activeKadersCount' => $activeKadersCount,
            'kadersWithShopsCount' => $kadersWithShopsCount,
        ])->setPaper('a4', 'portrait');

        return $pdf->stream('laporan-pendataan-kader-pkk.pdf');
    }

    public function productsPdf(Request $request)
    {
        $categoryId = $request->query('category_id');
        $shopId = $request->query('shop_id');

        $query = Product::with(['category', 'shop'])->orderBy('name');

        if ($categoryId) {
            $query->where('category_id', $categoryId);
        }
        if ($shopId) {
            $query->where('shop_id', $shopId);
        }

        $products = $query->get();
        $totalProducts = $products->count();
        $totalShops = Shop::count();
        $totalCategories = Category::count();

        $pdf = Pdf::loadView('pdf.products', [
            'products' => $products,
            'totalProducts' => $totalProducts,
            'totalShops' => $totalShops,
            'totalCategories' => $totalCategories,
        ])->setPaper('a4', 'portrait');

        return $pdf->stream('laporan-katalog-produk-up2k.pdf');
    }
}
