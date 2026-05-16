import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';

interface Lead {
    id?: number;
    business_name: string;
    phone?: string;
    website?: string;
    address?: string;
    status?: string;
}

export default function LeadList() {
    const { data, setData, post, processing, errors, reset } = useForm({
        keyword: '',
        location: '',
    });

    const [results, setResults] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setLoading(true);

        try {
            const res = await fetch('/leads/search/store', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute('content') || '',
                },
                
                body: JSON.stringify({
                    keyword: data.keyword,
                    location: data.location,
                }),
            });

            const json = await res.json();

            setResults(json.leads || []);
            console.log(json);
            reset();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head title="Lead List" />

            <div className="mx-auto mt-5 space-y-6">
                {/* HEADER */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Lead Search
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Search Google Business leads instantly using SerpAPI.
                    </p>
                </div>

                {/* SEARCH FORM */}
                <div className="rounded-xl border bg-card p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <Label>Keyword</Label>
                                <Input
                                    value={data.keyword}
                                    onChange={(e) =>
                                        setData('keyword', e.target.value)
                                    }
                                    placeholder="e.g. restaurant"
                                />
                                <InputError message={errors.keyword} />
                            </div>

                            <div>
                                <Label>Location</Label>
                                <Input
                                    value={data.location}
                                    onChange={(e) =>
                                        setData('location', e.target.value)
                                    }
                                    placeholder="e.g. Dhaka"
                                />
                                <InputError message={errors.location} />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading || processing}
                        >
                            {loading ? 'Searching...' : 'Search Leads'}
                        </Button>
                    </form>
                </div>

                {/* RESULTS TABLE */}
                <div className="rounded-xl border bg-card shadow-sm">
                    <div className="border-b p-4">
                        <h2 className="font-semibold">Lead Results</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="p-4 text-left">Business</th>
                                    <th className="p-4 text-left">Phone</th>
                                    <th className="p-4 text-left">Website</th>
                                    <th className="p-4 text-left">Address</th>
                                    <th className="p-4 text-left">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {results.length > 0 ? (
                                    results.map((lead, index) => (
                                        <tr key={index} className="border-t">
                                            <td className="p-4 font-medium">
                                                {lead.business_name}
                                            </td>

                                            <td className="p-4">
                                                {lead.phone || '-'}
                                            </td>

                                            <td className="p-4">
                                                {lead.website ? (
                                                    <a
                                                        href={lead.website}
                                                        target="_blank"
                                                        className="text-blue-600 underline"
                                                    >
                                                        Visit
                                                    </a>
                                                ) : (
                                                    '-'
                                                )}
                                            </td>

                                            <td className="p-4">
                                                {lead.address || '-'}
                                            </td>

                                            <td className="p-4">
                                                <span className="rounded bg-green-100 px-2 py-1 text-xs">
                                                    {lead.status || 'completed'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-8 text-center text-muted-foreground"
                                        >
                                            No leads found. Try searching above.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}
