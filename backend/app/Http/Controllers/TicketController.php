<?php

namespace App\Http\Controllers;

use App\Http\Requests\TicketRequest;
use App\Models\Ticket;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function store(TicketRequest $request){
        try {
        $ticket = $request->validated();

        Ticket::create($ticket);

        return response()->json([
            'message' => 'Ticket created'
        ], 201);

        } catch (\Exception $exception){
            \Log::error($exception);

            return response()->json([
                'message' => 'Ticket not created'
            ], 500);
        }
    }
}
