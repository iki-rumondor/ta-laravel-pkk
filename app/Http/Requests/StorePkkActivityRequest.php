<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePkkActivityRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->isAdmin();
    }

    public function rules(): array
    {
        return [
            'pokja_type' => ['required', 'string'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'location' => ['required', 'string', 'max:255'],
            'dusun_rt_rw' => ['required', 'string', 'max:255'],
            'start_time' => ['required', 'date'],
            'end_time' => ['required', 'date', 'after:start_time'],
            'cover_image' => ['nullable', 'image', 'max:2048'],
        ];
    }
}
