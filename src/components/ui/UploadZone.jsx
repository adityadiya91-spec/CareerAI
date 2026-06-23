import { UploadCloud } from 'lucide-react'

export default function UploadZone({ iconColor = 'text-primary', accept = '.pdf,.doc,.docx', label = 'Upload your resume' }) {
  return (
    <div className="upload-zone">
      <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-5">
        <UploadCloud size={28} className={iconColor} strokeWidth={1.5} />
      </div>
      <h3 className="text-base font-semibold mb-1.5">{label}</h3>
      <p className="text-sm text-muted-foreground mb-5 max-w-xs">
        Drag and drop your file here, or click to browse from your computer.
      </p>
      <button className="btn-primary">
        <UploadCloud size={14} />
        Choose File
      </button>
      <p className="text-xs text-muted-foreground mt-3">
        Supports {accept.split(',').join(', ')} — Max 5 MB
      </p>
    </div>
  )
}
