'use client'

import { useState, useCallback } from 'react'
import { ArrowLeft, Upload, X, FileImage, Film, FileText, Loader2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useOnboardingStore } from '@/store/onboarding'
import { useRouter } from 'next/navigation'

interface UploadedFile {
  id: string
  name: string
  size: number
  type: 'image' | 'video' | 'pdf'
  url: string
  uploading?: boolean
}

function getFileType(file: File): 'image' | 'video' | 'pdf' {
  if (file.type.startsWith('image/')) return 'image'
  if (file.type.startsWith('video/')) return 'video'
  return 'pdf'
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function AssetsUploadStep() {
  const { formData, prevStep } = useOnboardingStore()
  const router = useRouter()
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [dragOver, setDragOver] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleFiles = useCallback((fileList: FileList) => {
    Array.from(fileList).forEach((file) => {
      const maxSize = file.type.startsWith('video/') ? 100 * 1024 * 1024 : 10 * 1024 * 1024
      if (file.size > maxSize) return

      const id = crypto.randomUUID()
      const fileType = getFileType(file)
      const url = URL.createObjectURL(file)

      setFiles((prev) => [
        ...prev,
        { id, name: file.name, size: file.size, type: fileType, url },
      ])
    })
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      if (e.dataTransfer.files) handleFiles(e.dataTransfer.files)
    },
    [handleFiles]
  )

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push('/dashboard')
      }
    } catch {
      setSubmitting(false)
    }
  }

  const FileIcon = ({ type }: { type: 'image' | 'video' | 'pdf' }) => {
    if (type === 'image') return <FileImage className="w-5 h-5 text-blue-400" />
    if (type === 'video') return <Film className="w-5 h-5 text-purple-400" />
    return <FileText className="w-5 h-5 text-amber-400" />
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Creativos publicitarios</h2>
        <p className="text-zinc-400 text-sm">
          Sube logos, imágenes, videos o PDFs para tus anuncios (opcional)
        </p>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`relative rounded-xl border-2 border-dashed p-10 text-center transition-all ${
          dragOver ? 'border-orange-500 bg-orange-500/5' : 'border-zinc-700 hover:border-zinc-600'
        }`}
      >
        <input
          type="file"
          multiple
          accept="image/*,video/*,.pdf"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <Upload className="w-10 h-10 text-zinc-500 mx-auto mb-3" />
        <p className="text-zinc-300 font-medium mb-1">Arrastra archivos aquí</p>
        <p className="text-zinc-500 text-sm">o haz clic para seleccionar</p>
        <p className="text-zinc-600 text-xs mt-2">
          Imágenes, videos (max 100MB) y PDFs (max 10MB)
        </p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
            >
              <FileIcon type={file.type} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white truncate">{file.name}</div>
                <div className="text-xs text-zinc-500">{formatFileSize(file.size)}</div>
              </div>
              {file.uploading ? (
                <Loader2 className="w-4 h-4 text-orange-400 animate-spin" />
              ) : (
                <button
                  type="button"
                  onClick={() => removeFile(file.id)}
                  className="text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="rounded-xl border border-emerald-600/20 bg-emerald-600/5 p-4">
        <div className="flex items-center gap-2 text-emerald-400 mb-1">
          <CheckCircle className="w-4 h-4" />
          <span className="text-sm font-medium">Todo listo</span>
        </div>
        <p className="text-zinc-400 text-sm">
          Al finalizar, la IA generará una estrategia completa de campaña para{' '}
          <span className="text-white font-medium">{formData.businessInfo?.businessName || 'tu negocio'}</span>.
          Podrás revisarla antes de publicar en Meta Ads.
        </p>
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4" /> Anterior
        </Button>
        <Button
          type="button"
          size="lg"
          variant="gradient"
          onClick={handleSubmit}
          loading={submitting}
        >
          Generar campaña con IA
        </Button>
      </div>
    </div>
  )
}
