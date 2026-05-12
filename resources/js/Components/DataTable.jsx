import { motion, AnimatePresence } from 'framer-motion';

export default function DataTable({ columns, data, renderRow, emptyMessage = 'No records found.' }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                    <tr>
                        {columns.map((col, idx) => (
                            <th
                                key={idx}
                                scope="col"
                                className={`px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider ${col.className || ''}`}
                            >
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                    <AnimatePresence mode="popLayout">
                        {data.length === 0 ? (
                            <motion.tr
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <td colSpan={columns.length} className="px-6 py-12 text-center text-sm text-slate-500">
                                    {emptyMessage}
                                </td>
                            </motion.tr>
                        ) : (
                            data.map((item, index) => (
                                <motion.tr
                                    key={item.id || `row-${index}`}
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    transition={{ 
                                        duration: 0.2, 
                                        delay: Math.min(index * 0.03, 0.3) 
                                    }}
                                    className="hover:bg-slate-50/80 transition-colors group"
                                >
                                    {renderRow(item, index)}
                                </motion.tr>
                            ))
                        )}
                    </AnimatePresence>
                </tbody>
            </table>
        </div>
    );
}
