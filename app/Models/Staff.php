<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Staff extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'email',
        'phone',
        'link_type',
        'link',
        'about',
        'image',
        'position_id',
        'team_id',
    ];

    public function position(){
        return $this->belongsTo(Position::class);
    }

    public function team(){
        return $this->belongsTo(Team::class);
    }
}
