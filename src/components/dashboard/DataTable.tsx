import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp, Download, Table as TableIcon, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Column<T> {
    key: keyof T | string;
    header: string;
    accessor?: (item: T) => React.ReactNode;
    sortable?: boolean;
    filterable?: boolean;
    width?: string;
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    onRowClick?: (item: T) => void;
    searchable?: boolean;
    exportable?: boolean;
    pageSize?: number;
    emptyMessage?: string;
    className?: string;
    isLoading?: boolean;
}

export function DataTable<T extends { id: string }>({
    data,
    columns,
    onRowClick,
    searchable = true,
    exportable = true,
    pageSize = 10,
    emptyMessage = 'No data available',
    className = '',
    isLoading = false
}: DataTableProps<T>) {
    const [searchQuery, setSearchQuery] = useState('');
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

    // Filter data based on search
    const filteredData = useMemo(() => {
        if (!searchQuery.trim()) return data;

        return data.filter((item) => {
            return columns.some((col) => {
                const value = col.accessor
                    ? col.accessor(item)
                    : item[col.key as keyof T];

                return String(value).toLowerCase().includes(searchQuery.toLowerCase());
            });
        });
    }, [data, searchQuery, columns]);

    // Sort data
    const sortedData = useMemo(() => {
        if (!sortColumn) return filteredData;

        return [...filteredData].sort((a, b) => {
            const column = columns.find(c => c.key === sortColumn);
            if (!column) return 0;

            const aValue = column.accessor ? column.accessor(a) : a[column.key as keyof T];
            const bValue = column.accessor ? column.accessor(b) : b[column.key as keyof T];

            const aStr = String(aValue);
            const bStr = String(bValue);

            if (sortDirection === 'asc') {
                return aStr.localeCompare(bStr);
            } else {
                return bStr.localeCompare(aStr);
            }
        });
    }, [filteredData, sortColumn, sortDirection, columns]);

    // Paginate data
    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return sortedData.slice(startIndex, startIndex + pageSize);
    }, [sortedData, currentPage, pageSize]);

    const totalPages = Math.ceil(sortedData.length / pageSize);

    const handleSort = (columnKey: string) => {
        if (sortColumn === columnKey) {
            setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(columnKey);
            setSortDirection('asc');
        }
    };

    const handleSelectAll = () => {
        if (selectedRows.size === paginatedData.length) {
            setSelectedRows(new Set());
        } else {
            setSelectedRows(new Set(paginatedData.map(item => item.id)));
        }
    };

    const handleSelectRow = (id: string) => {
        const newSelected = new Set(selectedRows);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedRows(newSelected);
    };

    const handleExport = () => {
        // Simple CSV export
        const headers = columns.map(col => col.header).join(',');
        const rows = sortedData.map(item =>
            columns.map(col => {
                const value = col.accessor ? col.accessor(item) : item[col.key as keyof T];
                return `"${String(value).replace(/"/g, '""')}"`;
            }).join(',')
        );

        const csv = [headers, ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `export-${new Date().toISOString()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className={`bg-zinc-900/50 backdrop-blur-xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl ${className}`}>
            {/* Header Controls */}
            <div className="p-8 border-b border-white/5 space-y-6 bg-gradient-to-b from-white/[0.02] to-transparent">
                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center border border-brand-gold/20 shadow-lg shadow-brand-gold/5">
                            <TableIcon className="w-6 h-6 text-brand-gold" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white tracking-tight">Data Repository</h3>
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Management System v4.0</p>
                        </div>
                    </div>

                    <div className="flex flex-1 md:justify-end gap-3 w-full md:w-auto">
                        {searchable && (
                            <div className="relative flex-1 max-w-md group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-brand-gold transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Filter system records..."
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className="w-full pl-11 pr-4 py-3 bg-zinc-950/50 border border-white/10 rounded-2xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold/50 transition-all shadow-inner"
                                />
                            </div>
                        )}

                        {exportable && (
                            <button
                                onClick={handleExport}
                                className="flex items-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 group"
                            >
                                <Download className="w-4 h-4 group-hover:text-brand-gold transition-colors" />
                                Export
                            </button>
                        )}
                        <button className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
                            <Filter className="w-4 h-4 text-gray-400" />
                        </button>
                    </div>
                </div>

                {selectedRows.size > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between p-4 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-brand-gold text-white flex items-center justify-center text-xs font-black">
                                {selectedRows.size}
                            </div>
                            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
                                Entities Selected
                            </span>
                        </div>
                        <button
                            onClick={() => setSelectedRows(new Set())}
                            className="text-[10px] font-black uppercase tracking-widest text-brand-gold/60 hover:text-brand-gold transition-colors"
                        >
                            Batch Clear
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Table Area */}
            <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full border-collapse">
                    <thead className="bg-white/[0.01] border-b border-white/5">
                        <tr>
                            <th className="px-8 py-5 text-left">
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                                        onChange={handleSelectAll}
                                        className="w-5 h-5 rounded-lg border-white/10 bg-zinc-950/50 text-brand-gold focus:ring-brand-gold/50 cursor-pointer checked:bg-brand-gold"
                                    />
                                </div>
                            </th>
                            {columns.map((column) => (
                                <th
                                    key={String(column.key)}
                                    className={`px-6 py-5 text-left text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ${column.sortable ? 'cursor-pointer hover:text-brand-gold select-none' : ''
                                        } transition-colors`}
                                    onClick={() => column.sortable && handleSort(String(column.key))}
                                    style={{ width: column.width }}
                                >
                                    <div className="flex items-center gap-2">
                                        {column.header}
                                        {column.sortable && (
                                            <div className={`transition-all ${sortColumn === column.key ? 'opacity-100 text-brand-gold' : 'opacity-20 group-hover:opacity-100'}`}>
                                                {sortColumn === column.key && sortDirection === 'desc' ? (
                                                    <ChevronDown className="w-4 h-4" />
                                                ) : (
                                                    <ChevronUp className="w-4 h-4" />
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <AnimatePresence mode="popLayout">
                            {isLoading ? (
                                Array.from({ length: pageSize }).map((_, i) => (
                                    <tr key={`skeleton-${i}`} className="bg-transparent">
                                        <td className="px-8 py-6">
                                            <div className="h-5 w-5 rounded bg-white/5 animate-pulse" />
                                        </td>
                                        {columns.map((_, j) => (
                                            <td key={`skeleton-${i}-${j}`} className="px-6 py-6">
                                                <div className="h-4 w-full bg-white/5 rounded-full animate-pulse" />
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : paginatedData.length === 0 ? (
                                <tr>
                                    <td colSpan={columns.length + 1} className="px-8 py-24 text-center">
                                        <div className="flex flex-col items-center gap-4 opacity-20">
                                            <TableIcon className="w-12 h-12 text-gray-400" />
                                            <p className="text-sm font-black uppercase tracking-[0.3em] text-gray-400">{emptyMessage}</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                paginatedData.map((item, index) => (
                                    <motion.tr
                                        key={item.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        transition={{ delay: index * 0.03 }}
                                        onClick={() => onRowClick?.(item)}
                                        className={`group hover:bg-white/[0.03] transition-all ${onRowClick ? 'cursor-pointer' : ''
                                            } ${selectedRows.has(item.id) ? 'bg-brand-gold/5' : ''}`}
                                    >
                                        <td className="px-8 py-6">
                                            <input
                                                type="checkbox"
                                                checked={selectedRows.has(item.id)}
                                                onChange={() => handleSelectRow(item.id)}
                                                onClick={(e) => e.stopPropagation()}
                                                className="w-5 h-5 rounded-lg border-white/10 bg-zinc-950/50 text-brand-gold focus:ring-brand-gold/50 cursor-pointer transition-all group-hover:border-brand-gold/50"
                                            />
                                        </td>
                                        {columns.map((column) => (
                                            <td key={String(column.key)} className="px-6 py-6 text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                                                {column.accessor
                                                    ? column.accessor(item)
                                                    : String(item[column.key as keyof T])}
                                            </td>
                                        ))}
                                    </motion.tr>
                                ))
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="px-8 py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/[0.01]">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                        Showing results <span className="text-white">{((currentPage - 1) * pageSize) + 1}</span> — <span className="text-white">{Math.min(currentPage * pageSize, sortedData.length)}</span> of <span className="text-brand-gold">{sortedData.length}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className="px-6 py-3 bg-white/5 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed text-[10px] font-black uppercase tracking-widest text-white rounded-2xl border border-white/10 transition-all hover:scale-105"
                        >
                            Previous
                        </button>
                        <div className="flex items-center gap-1.5">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum;
                                if (totalPages <= 5) pageNum = i + 1;
                                else if (currentPage <= 3) pageNum = i + 1;
                                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                                else pageNum = currentPage - 2 + i;

                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => setCurrentPage(pageNum)}
                                        className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${currentPage === pageNum
                                            ? 'bg-brand-gold text-white shadow-lg shadow-brand-gold/20 scale-110'
                                            : 'bg-white/5 hover:bg-white/10 text-gray-500 hover:text-white border border-white/5'
                                            }`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                        </div>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                            className="px-6 py-3 bg-white/5 hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed text-[10px] font-black uppercase tracking-widest text-white rounded-2xl border border-white/10 transition-all hover:scale-105"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
