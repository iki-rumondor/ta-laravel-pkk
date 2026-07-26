<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class GuideController extends Controller
{
    public function wargaIndex(): Response
    {
        return Inertia::render('Warga/Guide/Index');
    }

    public function kaderIndex(): Response
    {
        return Inertia::render('Kader/Guide/Index');
    }
}
