<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\MessageType;
use App\Models\ReferralSource;
use App\Models\Report;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index()
    {
        $msg_types = MessageType::all();
        $referral_sources = ReferralSource::all();

        return Inertia::render('ContactUs', [
            'msg_types' => $msg_types,
            'referral_sources' => $referral_sources,
        ]);
    }

    public function send(Request $request)
    {
        try {
            $validated = $request->validate([
                'name' => 'required',
                'email' => 'required',
                'company' => 'required',
                'country' => 'required',
                'msg_body' => 'required',
                'msg_type_id' => 'required',
                'referral_source_id' => 'required',
                // 'checked' => 'required',
            ]);

            Report::create($validated);

            return back()->with('success', 'Message sent');
        } catch (Exception $e) {
            return back()->with('error', 'Something went wrong | ' . $e->getMessage());
        }
    }
}
