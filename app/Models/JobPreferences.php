<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobPreferences extends Model
{
    protected $fillable = [
        'job_list_id',
        'preference',
    ];

    public function job()
    {
        return $this->belongsTo(JobList::class);
    }
}
