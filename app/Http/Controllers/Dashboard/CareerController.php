<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use App\Models\JobList;
use App\Models\JobType;
use App\Models\Location;
use App\Models\Position;
use App\Models\ReferralSource;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class CareerController extends Controller
{
    public function index(Request $request)
    {
        $types = JobType::all();
        $areas = Position::all();
        $locations = Location::all();
        $jobs = JobList::with(['job_type', 'position', 'location'])
            ->when($request->job_type_id, function ($query, $job_type_id) {
                $query->where('job_type_id', $job_type_id);
            })
            ->when($request->position_id, function ($query, $position_id) {
                $query->where('position_id', $position_id);
            })
            ->when($request->location_id, function ($query, $location_id) {
                $query->where('location_id', $location_id);
            })
            ->get();

        return Inertia::render("Career", [
            'jobs' => $jobs,
            'areas' => $areas,
            'types' => $types,
            'locations' => $locations,
            'filters' => $request->only([
                'job_type_id',
                'position_id',
                'location_id',
            ])
        ]);
    }

    public function preview($id)
    {
        $job = JobList::with([
            'role_description',
            'job_preferences',
            'location',
            'position',
        ])->find($id);

        $referral_sources = ReferralSource::all();

        return Inertia::render('CareerPreview', [
            'job' => $job,
            'referral_sources' => $referral_sources,
        ]);
    }

    public function apply(Request $request, $job_id)
    {
        $validated = Validator::make($request->all(), [
            'name' => ['required', 'string'],
            'email' => ['required', 'email'],
            'comment' => ['nullable', 'string', 'min:10'],
            'file' => ['nullable', 'file', 'mimes:docx,pdf', 'max:10240'],
            'referral_source_id' => ['numeric'],
        ], [
            'file.mimes' => 'Uploaded file must be a .docx or .pdf file.',
            'referral_source_id.numeric' => 'You should select an option to proceed.',
        ]);

        if (JobApplication::where('job_list_id', $job_id)->where('email', $request->email)->first()) {
            return redirect()
                ->route('career.preview', $job_id)
                ->with(
                    'error',
                    'You have already applied for this positiion! Please check your email for any updates.'
                );
        }

        if ($validated->fails()) {
            return redirect()
                ->route('career.preview', $job_id)
                ->withErrors($validated)
                ->withInput();
        }

        $file_name = null;

        if ($request->hasFile('file')) {
            $file = $request->file('file');

            $file_name = 'apl_' . time() . '.' . $file->getClientOriginalExtension();

            $file->move(
                public_path('uploads/career'),
                $file_name
            );
        }

        JobApplication::create([
            'full_name' => $request->name,
            'email' => $request->email,
            'comment' => $request->comment,
            'file_url' => $file_name,
            'referral_source_id' => $request->referral_source_id,
            'job_list_id' => $job_id,
        ]);

        return redirect()
            ->route('career.preview', $job_id)
            ->with(
                'success',
                'Application submitted! We’ll review it within two weeks. Please check your email for updates.'
            );
    }

    public function test()
    {
        $referral_sources = ReferralSource::all();

        return Inertia::render('Test', [
            'referral_sources' => $referral_sources,
        ]);
    }
}
