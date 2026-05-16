import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogClose,
} from '@/components/ui/dialog';
interface Lead {
    id: number;
    business_name: string;
    phone?: string;
    website?: string;
    address?: string;
    rating?: number;
    reviews_count?: number;
}

interface Props {
    leads: {
        data: Lead[];
        links: any[];
    };
}

export default function LeadList({ leads }: Props) {
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        keyword: '',
        location: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/leads/search/store', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const deleteLead = (id: number) => {
        if (!confirm('Are you sure?')) return;

        router.delete(`/leads/${id}`, {
            preserveScroll: true,
        });
    };

    const viewLead = async (lead: Lead) => {
        setSelectedLead(lead);
        setOpen(true);
    };

    return (
        <>
            <Head title="Lead List" />

            <div className="mx-auto space-y-6">
                {/* HEADER */}
                <div>
                    <h1 className="text-3xl font-bold">Lead Search</h1>
                    <p className="text-muted-foreground">
                        Search and manage business leads
                    </p>
                </div>

                {/* SEARCH FORM */}
                <div className="rounded-xl border bg-card p-6">
                    <form onSubmit={handleSubmit}>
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

                        <Button className="mt-4 w-full" disabled={processing}>
                            {processing ? 'Searching...' : 'Search Leads'}
                        </Button>
                    </form>
                </div>

                {/* TABLE */}
                <div className="overflow-hidden rounded-xl border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted">
                            <tr>
                             <th className="p-3 text-left">ID</th>
                                <th className="p-3 text-left">Business</th>
                                <th className="p-3 text-left">Phone</th>
                                <th className="p-3 text-left">Website</th>
                                <th className="p-3 text-left">Address</th>
                                <th className="p-3 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {leads.data.length > 0 ? (
                                leads.data.map((lead) => (
                                    <tr key={lead.id} className="border-t">
                                         <td className="p-3 font-medium">
                                            {lead.id}
                                        </td>



                                        <td className="p-3 font-medium">
                                            {lead.business_name}
                                        </td>

                                        <td className="p-3">
                                            {lead.phone || '-'}
                                        </td>

                                        <td className="p-3">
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

                                        <td className="p-3">
                                            {lead.address || '-'}
                                        </td>

                                        <td className="flex gap-2 p-3">
                                            <Button
                                                size="sm"
                                                onClick={() => viewLead(lead)}
                                            >
                                                View
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() =>
                                                    deleteLead(lead.id)
                                                }
                                            >
                                                Delete
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="p-6 text-center text-muted-foreground"
                                    >
                                        No leads found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION */}
                <div className="flex flex-wrap gap-2">
                    {leads.links.map((link: any, i: number) => (
                        <Button
                            key={i}
                            disabled={!link.url}
                            onClick={() => router.get(link.url)}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={link.active ? 'bg-black text-white' : ''}
                        />
                    ))}
                </div>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                            <DialogTitle>Lead Details</DialogTitle>
                        </DialogHeader>

                        {selectedLead && (
                            <div className="mt-4 space-y-3 text-sm">
                                <p>
                                    <span className="font-semibold">
                                        Business:
                                    </span>{' '}
                                    {selectedLead.business_name}
                                </p>

                                <p>
                                    <span className="font-semibold">
                                        Phone:
                                    </span>{' '}
                                    {selectedLead.phone || '-'}
                                </p>

                                <p>
                                    <span className="font-semibold">
                                        Website:
                                    </span>{' '}
                                    {selectedLead.website ? (
                                        <a
                                            href={selectedLead.website}
                                            target="_blank"
                                            className="text-blue-600 underline"
                                        >
                                            Visit
                                        </a>
                                    ) : (
                                        '-'
                                    )}
                                </p>

                                <p>
                                    <span className="font-semibold">
                                        Address:
                                    </span>{' '}
                                    {selectedLead.address || '-'}
                                </p>
                            </div>
                        )}

                        <div className="mt-6 flex justify-end">
                            <DialogClose asChild>
                                <button className="rounded bg-black px-4 py-2 text-white">
                                    Close
                                </button>
                            </DialogClose>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </>
    );
}
