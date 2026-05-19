<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Position extends Model
{
    protected $fillable = ['title'];
    public function staff()
    {
        return $this->hasMany(Staff::class);
    }

    public function jobs()
    {
        return $this->hasMany(JobList::class);
    }
}
