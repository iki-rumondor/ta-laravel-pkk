<?php

namespace App\Observers;

use App\Models\PkkActivityAttendance;
use Illuminate\Support\Facades\Storage;

class PkkActivityAttendanceObserver
{
    public function deleted(PkkActivityAttendance $attendance): void
    {
        if ($attendance->attendance_image && Storage::disk('public')->exists($attendance->attendance_image)) {
            Storage::disk('public')->delete($attendance->attendance_image);
        }
    }
}
