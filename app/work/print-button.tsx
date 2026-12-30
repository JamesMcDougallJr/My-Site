'use client'

export function PrintButton(): JSX.Element {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
    >
      Print or save as PDF
    </button>
  )
}
