<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\MessageType;
use App\Models\ReferralSource;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $msg_types = MessageType::all();
        $referral_sources = ReferralSource::all();

        return Inertia::render('Home', [
            'msg_types' => $msg_types,
            'referral_sources' => $referral_sources,
        ]);
    }
}
