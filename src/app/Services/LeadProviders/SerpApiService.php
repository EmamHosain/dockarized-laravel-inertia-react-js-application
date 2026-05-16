<?php

namespace App\Services\LeadProviders;

use Illuminate\Support\Facades\Http;

class SerpApiService
{
    public function search(string $keyword, string $location): array
    {
        $response = Http::get('https://serpapi.com/search.json', [
            'engine' => 'google',
            'q' => $keyword,
            'location' => $location,
            'api_key' => env('SEARP_PRIVATE_API_KEY'),
        ]);
        return $response->json();
    }
}
