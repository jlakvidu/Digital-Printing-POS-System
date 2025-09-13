<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;

Route::post('/admin/register/{userId}', [AdminController::class, 'store']);
Route::delete('/admin/remove/{userId}', [AdminController::class, 'removeAdmin']);
