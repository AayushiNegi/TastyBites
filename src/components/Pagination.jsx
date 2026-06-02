export default function Pagination({ page, totalPages, onChange }) {
  return (
    <div className="flex items-center justify-center gap-4 pt-8">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:bg-slate-100 dark:border-slate-700 dark:enabled:hover:bg-slate-800"
      >
        ← Prev
      </button>
      <span className="text-sm text-slate-500">
        Page {page} of {totalPages || 1}
      </span>
      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:bg-slate-100 dark:border-slate-700 dark:enabled:hover:bg-slate-800"
      >
        Next →
      </button>
    </div>
  )
}
