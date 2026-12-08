'use client';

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
            accessorKey: "email", 
            header: "Contact Person Name",
            size: "220"
        },
        { 
            accessorKey: "role", 
            header: "Business Email",
            size: "300"
        },
        { 
            accessorKey: "country", 
            header: "Country",
        },
        { 
            accessorKey: "number", 
            header: "Phone / WhatsApp",
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="table-action">
                    <button type="button" onClick={() => console.log(row.original._id)} className="btn delete-btn"><i className="ri-delete-bin-7-line"></i> Delete</button>
                </div>
            )
        }
    ];

    const data = [];

    return (
        <>
            <PageBreadcrumb title="All category" subName="Category" />
            <DataTable columns={columns} data={data} />
        </>
    )
}