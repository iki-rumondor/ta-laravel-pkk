<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class AttendPkkActivityRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isKader() || $this->user()->isAdmin();
    }

    public function rules(): array
    {
        return [
            'attendance_image' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
            'notes' => ['nullable', 'string', 'max:500'],
        ];
    }
}
