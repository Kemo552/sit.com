<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobList extends Model
{
    protected $fillable = [
        'title',
        'job_type_id',
        'position_id',
        'location',
        'brief',
    ];

    public function position()
    {
        return $this->belongsTo(Position::class);
    }

    public function job_type()
    {
        return $this->belongsTo(JobType::class);
    }

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    public function role_description()
    {
        return $this->hasMany(JobRoleDescription::class);
    }

    public function job_preferences()
    {
        return $this->hasMany(JobPreferences::class);
    }
}
