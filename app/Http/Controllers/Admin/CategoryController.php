<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    /**
     * Menampilkan daftar seluruh kategori produk beserta jumlah produk terkait.
     */
    public function index(): Response
    {
        $categories = Category::query()
            ->withCount('products')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Categories/Index', [
            'categories' => $categories,
        ]);
    }

    /**
     * Menyimpan kategori produk baru.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:categories,name'],
        ]);

        $slug = Str::slug($validated['name']);
        
        // Ensure slug uniqueness
        $originalSlug = $slug;
        $count = 1;
        while (Category::where('slug', $slug)->exists()) {
            $slug = "{$originalSlug}-{$count}";
            $count++;
        }

        Category::create([
            'uuid' => (string) Str::uuid(),
            'name' => trim($validated['name']),
            'slug' => $slug,
        ]);

        return back()->with('success', "Kategori produk '{$validated['name']}' berhasil ditambahkan.");
    }

    /**
     * Memperbarui data kategori produk.
     */
    public function update(Request $request, Category $category): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'unique:categories,name,' . $category->id],
        ]);

        $slug = Str::slug($validated['name']);
        
        $originalSlug = $slug;
        $count = 1;
        while (Category::where('slug', $slug)->where('id', '!=', $category->id)->exists()) {
            $slug = "{$originalSlug}-{$count}";
            $count++;
        }

        $category->update([
            'name' => trim($validated['name']),
            'slug' => $slug,
        ]);

        return back()->with('success', "Kategori produk '{$category->name}' berhasil diperbarui.");
    }

    /**
     * Menghapus kategori produk (dengan proteksi jika ada produk terikat).
     */
    public function destroy(Category $category): RedirectResponse
    {
        if ($category->products()->count() > 0) {
            return back()->with('error', "Kategori '{$category->name}' tidak dapat dihapus karena masih digunakan oleh {$category->products()->count()} produk UP2K.");
        }

        $name = $category->name;
        $category->delete();

        return back()->with('success', "Kategori produk '{$name}' berhasil dihapus.");
    }
}
