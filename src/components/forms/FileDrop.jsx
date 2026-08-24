import { useRef, useState } from 'react'
import { Paperclip, X, Image as ImageIcon, FileText } from 'lucide-react'

export default function FileDrop({ value, onChange }) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  function handleFiles(files) {
    const file = files?.[0]
    if (!file) return
    const isImage = file.type.startsWith('image/')
    onChange({ name: file.name, size: file.size, isImage, previewUrl: isImage ? URL.createObjectURL(file) : null })
  }

  return (
    <div>
      <label className="label">Attachment</label>
      {!value ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files) }}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors ${dragOver ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20' : 'border-ink-200 dark:border-ink-700 hover:border-brand-400'}`}
        >
          <Paperclip size={20} className="text-ink-400" />
          <p className="text-sm text-ink-500 dark:text-ink-400">
            <span className="font-semibold text-brand-600 dark:text-brand-400">Click to upload</span> or drag and drop an image or document
          </p>
          <input ref={inputRef} type="file" accept="image/*,.pdf,.doc,.docx" className="hidden" onChange={(e) => handleFiles(e.target.files)} />
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-lg border border-ink-200 dark:border-ink-700 p-3">
          {value.isImage && value.previewUrl ? (
            <img src={value.previewUrl} alt="Attachment preview" className="h-12 w-12 rounded-md object-cover" />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-ink-100 dark:bg-ink-800 text-ink-400">
              {value.isImage ? <ImageIcon size={20} /> : <FileText size={20} />}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink-700 dark:text-ink-100">{value.name}</p>
            <p className="text-xs text-ink-400">{value.size ? `${(value.size / 1024).toFixed(0)} KB` : 'Attached'}</p>
          </div>
          <button type="button" onClick={() => onChange(null)} aria-label="Remove attachment" className="rounded-md p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
