<?php

namespace App\Jobs;

use App\Models\Lead;
use App\Models\Search;
use App\Services\LeadProviders\SerpApiService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Queue\SerializesModels;

class ProcessLeadSearchJob implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(public Search $search) {}

    public function handle(): void
    {
        try {

            Log::info('JOB STARTED');

            $service = new SerpApiService();

            $results = $service->search(
                $this->search->keyword,
                $this->search->location
            );

            // $json_data = json_decode($results, true);
            $data =  $results['local_results']['places'];

            Log::info('SERP RESULTS', [
                'results' => $data,
            ]);

            foreach ($data as $item) {

                Log::info('INSERTING LEAD', [
                    'title' => $item['title'] ?? null,
                ]);

                Lead::create([
                    'search_id' => $this->search->id,

                    'business_name' => $item['title'] ?? null,
                    'address'       => $item['address'] ?? null,
                    'phone'         => $item['phone'] ?? null,
                    'website'       => $item['website'] ?? null,

                    'rating'        => $item['rating'] ?? null,
                    'reviews_count' => $item['reviews'] ?? null,

                    'latitude'      => $item['gps_coordinates']['latitude'] ?? null,
                    'longitude'     => $item['gps_coordinates']['longitude'] ?? null,

                    'type'          => $item['type'] ?? null,

                    'place_id'      => $item['place_id'] ?? null,
                    'provider_id'   => $item['provider_id'] ?? null,

                    'thumbnail'     => $item['thumbnail'] ?? null,
                    'thumbnail_large' => $item['thumbnail_large'] ?? null,

                    'position'      => $item['position'] ?? null,

                    'source'        => 'serpapi',
                ]);
            }

            $this->search->update([
                'status' => 'completed',
            ]);

            Log::info('JOB COMPLETED');
        } catch (\Throwable $th) {

            Log::error('JOB FAILED', [
                'message' => $th->getMessage(),
                'line' => $th->getLine(),
                'file' => $th->getFile(),
            ]);

            $this->search->update([
                'status' => 'failed',
            ]);
        }
    }
}
