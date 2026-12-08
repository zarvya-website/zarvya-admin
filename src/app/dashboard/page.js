'use client';

import Image from "next/image";
import DataTable from "@/components/DataTable";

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
            <div className="dashboard-welcome">
                <div className="content-area">
                    <span>Administration</span>
                    <h1>Dashboard overview</h1>
                    <p>Manage your workspace and keep your user directory organized.</p>
                </div>
                <div className="img-box">
                    <Image src="/icons/grid.svg" width={280} height={280} alt="grid-image" className="img-fluid" />
                </div>
            </div>
            <DataTable columns={columns} data={data} />
        </>
    )
}