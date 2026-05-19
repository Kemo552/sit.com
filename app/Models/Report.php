<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Report extends Model
{
    protected $fillable = [
        'name',
        'email',
        'company',
        'country',
        'msg_type_id',
        'msg_body',
        'referral_source_id',
    ];
}
