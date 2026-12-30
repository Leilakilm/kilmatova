<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class TicketRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:tickets,email'],
            'message' => ['required', 'string', 'max:255'],
            'agree' => ['required', 'accepted'],
        ];
    }
    public function attributes(): array
    {
        return [
            'email' => 'email',
        ];
    }
}
