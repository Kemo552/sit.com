<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Staff;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StaffController extends Controller
{
    public function index()
    {
        $staff = Staff::with(['position', 'team'])->get();

        return Inertia::render("AboutUs", [
            "staff" => $staff,
        ]);
    }
}
