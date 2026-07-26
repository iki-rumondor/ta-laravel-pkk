<?php

use App\Enums\PokjaTypeEnum;
use App\Enums\RoleEnum;
use App\Models\Category;
use App\Models\Product;
use App\Models\Shop;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

function createAdminUser(): User {
    return User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Admin Desa Test',
        'username' => 'admintest_' . Str::random(5),
        'password' => Hash::make('password'),
        'role' => RoleEnum::ADMIN,
        'is_admin' => true,
    ]);
}

test('admin can access category list page', function () {
    $admin = createAdminUser();

    $response = $this->actingAs($admin)->get(route('admin.categories.index'));

    $response->assertStatus(200);
});

test('admin can create a new category', function () {
    $admin = createAdminUser();

    $response = $this->actingAs($admin)->post(route('admin.categories.store'), [
        'name' => 'Olahan Keripik Unik',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('categories', [
        'name' => 'Olahan Keripik Unik',
        'slug' => 'olahan-keripik-unik',
    ]);
});

test('admin can update an existing category', function () {
    $admin = createAdminUser();

    $category = Category::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kategori Lama',
        'slug' => 'kategori-lama',
    ]);

    $response = $this->actingAs($admin)->put(route('admin.categories.update', $category->uuid), [
        'name' => 'Kategori Baru Reborn',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('categories', [
        'id' => $category->id,
        'name' => 'Kategori Baru Reborn',
        'slug' => 'kategori-baru-reborn',
    ]);
});

test('admin cannot delete category if it has associated products', function () {
    $admin = createAdminUser();

    $seller = User::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Seller Kader',
        'username' => 'seller_' . Str::random(5),
        'password' => Hash::make('password'),
        'role' => RoleEnum::KADER,
        'is_kader' => true,
    ]);

    $shop = Shop::create([
        'uuid' => (string) Str::uuid(),
        'user_id' => $seller->id,
        'name' => 'Toko Test UP2K',
        'owner_name' => 'Owner',
        'pokja_category' => PokjaTypeEnum::POKJA_2,
        'address' => 'Dusun 1',
        'phone_number' => '0812',
        'shop_image' => 'a.jpg',
        'identity_image' => 'b.jpg',
        'qris_image' => 'c.jpg',
        'is_verified' => true,
    ]);

    $category = Category::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kategori Berisi Produk',
        'slug' => 'kategori-berisi-produk',
    ]);

    Product::create([
        'uuid' => (string) Str::uuid(),
        'shop_id' => $shop->id,
        'category_id' => $category->id,
        'name' => 'Keripik Sambal',
        'price' => 15000,
        'stock' => 10,
        'unit' => 'pcs',
    ]);

    $response = $this->actingAs($admin)->delete(route('admin.categories.destroy', $category->uuid));

    $response->assertRedirect();
    $this->assertDatabaseHas('categories', [
        'id' => $category->id,
    ]);
});

test('admin can delete empty category', function () {
    $admin = createAdminUser();

    $category = Category::create([
        'uuid' => (string) Str::uuid(),
        'name' => 'Kategori Kosong',
        'slug' => 'kategori-kosong',
    ]);

    $response = $this->actingAs($admin)->delete(route('admin.categories.destroy', $category->uuid));

    $response->assertRedirect();
    $this->assertDatabaseMissing('categories', [
        'id' => $category->id,
    ]);
});

