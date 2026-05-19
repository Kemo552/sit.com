<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobApplication extends Model
{
    protected $fillable = [
        'full_name',
        'email',
        'comment',
        'file_url',
        'referral_source_id',
        'job_list_id',
    ];
}
