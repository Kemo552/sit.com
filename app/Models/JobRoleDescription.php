<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobRoleDescription extends Model
{
    protected $fillable = [
        'job_list_id',
        'description',
    ];

    public function job()
    {
        return $this->belongsTo(JobList::class);
    }
}
