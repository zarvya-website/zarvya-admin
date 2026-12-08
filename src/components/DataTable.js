import {
    useTable,
    tableFeatures,
    flexRender,
    rowSortingFeature,
    createSortedRowModel,
    globalFilteringFeature,
    createFilteredRowModel,
    rowPaginationFeature,
    createPaginatedRowModel
} from "@tanstack/react-table";
import { useState } from "react";

export default function DataTable({ data, columns }) {

    const [globalFilter, setGlobalFilter] = useState("");
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 10
    });

    const features = tableFeatures({
        rowSortingFeature,
        sortedRowModel: createSortedRowModel(),
        globalFilteringFeature,
        filteredRowModel: createFilteredRowModel(),
        rowPaginationFeature,
        paginatedRowModel: createPaginatedRowModel()
    });

    const table = useTable({
        features,
        columns,
        data,
        state: {
            globalFilter,
            pagination
        },
        onGlobalFilterChange: setGlobalFilter,
        onPaginationChange: setPagination
    });

    const totalRows = table.getRowCount();

    const startRow = totalRows ? pagination.pageIndex * pagination.pageSize + 1 : 0;

    const endRow = Math.min((pagination.pageIndex + 1) * pagination.pageSize, totalRows);

    return (
        <div className="table-layout">
            <div className="table-search">
                <input type="search" placeholder="Search..." value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} className="form-control" />
            </div>
            <div className="table-responsive">
                <table className="table">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    const canSort = header.column.getCanSort();
                                    const sorted = header.column.getIsSorted();

                                    return (
                                        <th key={header.id} onClick={canSort ? header.column.getToggleSortingHandler() : undefined} style={{
                                            width: `${header.column.columnDef.size || 200}px`,
                                            cursor: canSort ? "pointer" : "default"
                                        }}>
                                            {header.isPlaceholder ? null : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                            
                                            {canSort && (
                                                <span className="sort-icon">
                                                    {sorted === "asc" ? "↑" :
                                                    sorted === "desc" ? "↓" : "⇅"}
                                                </span>
                                            )}
                                        </th>
                                    )
                                })}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id}>
                                    {row.getAllCells().map((cell) => (
                                        <td key={cell.id} style={{
                                            width: `${cell.column.columnDef.size || 200}px`
                                        }}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            ) ?? cell.getValue()}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={table.getAllColumns().length} className="text-center py-4">
                                    No Data Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <div className="table-pagination">
                <div className="pagination-left">
                    <label className="page-size">
                        <span>Rows per page</span>
                        <select className="form-select" value={pagination.pageSize} onChange={(e) => table.setPageSize(Number(e.target.value))}>
                            {[5, 10, 20, 50].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </label>
                    <div className="pagination-info">
                        Showing {startRow} to {endRow} of {totalRows} entries
                    </div>
                </div>
                <div className="pagination-buttons">
                    <button type="button" className="btn-prev" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</button>
                    <button type="button" className="btn-next" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</button>
                </div>
            </div>
        </div>
    )
}