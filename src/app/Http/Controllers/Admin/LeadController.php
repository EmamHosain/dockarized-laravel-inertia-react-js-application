<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Search;
use App\Jobs\ProcessLeadSearchJob;
use App\Services\LeadProviders\SerpApiService;
use App\Models\Lead;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;

class LeadController extends Controller
{
    public function list()
    {
        $leads = Lead::latest()->paginate(10);
        return Inertia::render('leads/lead-list', [
            'leads' => $leads,
        ]);
    }

    public function leadSearch()
    {
        return Inertia::render('leads/search');
    }



    public function leadStore(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'keyword' => ['required', 'string', 'max:255'],
            'location' => ['required', 'string', 'max:255'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $data = $validator->validated();

            $search = Search::create([
                'keyword' => $data['keyword'],
                'location' => $data['location'],
                'status' => 'processing',
            ]);
            ProcessLeadSearchJob::dispatch($search);
            return response()->json([
                'success' => true,
                'leads' => Lead::where('search_id', $search->id)->latest()->get(),
            ], 200);

            
        } catch (\Throwable $th) {
            return response()->json([
                'success' => true,
                'leads' => $th->getMessage(),
            ], 500);
        }
    }

    public function destroy(Lead $lead)
    {
        $lead->delete();
        return redirect()
            ->back()
            ->with('success', 'Lead deleted successfully.');
    }

    public function show(Lead $lead)
    {
        return response()->json($lead);
    }
}
