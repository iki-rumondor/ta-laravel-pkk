<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreShopRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isKader() || $this->user()->isAdmin();
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'owner_name' => ['required', 'string', 'max:255'],
            'pokja_category' => ['required', 'string'],
            'address' => ['required', 'string'],
            'phone_number' => ['required', 'string', 'max:20'],
            'shop_image' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
            'identity_image' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
            'qris_image' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
        ];
    }
}
