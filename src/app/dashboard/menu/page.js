'use client';

import Link from "next/link";
import DataTable from "@/components/DataTable";
import PageBreadcrumb from "@/components/pageBreadcrumb";

export default function Page() {

    const columns = [
        {
            id: "sno",
            header: "#",
            cell: ({ row }) => row.index + 1
        },
        { 
            accessorKey: "name", 
            header: "Menu Name",
            size: 400
        },
        { 
            accessorKey: "email", 
            header: "Status",
        },
        { 
            accessorKey: "role", 
            header: "Order",
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="table-action">
                    <Link href={`/dashboard/menu/edit/${row.original._id}`} className="btn edit-btn"><i className="ri-pencil-line"></i> Edit</Link>
                    <button type="button" onClick={() => console.log(row.original._id)} className="btn delete-btn"><i className="ri-delete-bin-7-line"></i> Delete</button>
                </div>
            )
        }
    ];

    const data = [];

    return (
        <>
            <PageBreadcrumb title="All Menu" subName="Manage Menu" />
            <DataTable columns={columns} data={data} />
        </>
    )
}