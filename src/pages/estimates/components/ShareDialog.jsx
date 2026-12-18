import { useEffect, useState } from 'react'
import { X, MessageCircle, Share2, Download, CheckCircle2 } from 'lucide-react'
import { whatsAppUrl } from '../lib/whatsapp.js'

/**
 * Shown after the PDF has been generated and downloaded. WhatsApp links
 * (wa.me) cannot carry attachments, so the message opens pre-filled and the
 * downloaded PDF is attached manually. On devices that support the Web Share
 * API with files (most phones), the PDF can be shared directly instead.
 */
export default function ShareDialog({ share, onClose, onDownloadAgain }) {
  const [message, setMessage] = useState(share.message)
  const canShareFile =
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [share.file] })

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const shareNative = async () => {
    try {
      await navigator.share({ files: [share.file], text: message, title: share.file.name })
    } catch {
      /* user cancelled */
    }
  }

  const pretty = `+${share.number.slice(0, share.number.length - 10)} ${share.number.slice(-10, -5)} ${share.number.slice(-5)}`

  return (
    <div className="est-modal est-modal-center" role="dialog" aria-modal="true" aria-labelledby="share-title">
      <div className="est-dialog">
        <div className="est-dialog-head">
          <h2 id="share-title">
            <MessageCircle size={18} /> Share via WhatsApp
          </h2>
          <button type="button" className="est-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="est-dialog-ok">
          <CheckCircle2 size={16} />
          <span>
            <strong>{share.file.name}</strong> was downloaded to this device.
          </span>
        </div>

        <ol className="est-steps">
          <li>Open WhatsApp: the chat with <strong>{pretty}</strong> opens with this message ready.</li>
          <li>Attach the downloaded PDF using the 📎 button, then send.</li>
        </ol>

        <label className="est-label" htmlFor="wa-message">
          Message (editable)
        </label>
        <textarea
          id="wa-message"
          className="est-input est-wa-text"
          rows={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="est-dialog-actions">
          <button type="button" className="est-btn est-btn-ghost" onClick={onDownloadAgain}>
            <Download size={15} /> Download again
          </button>
          {canShareFile && (
            <button type="button" className="est-btn est-btn-ghost" onClick={shareNative}>
              <Share2 size={15} /> Share PDF via apps
            </button>
          )}
          <a
            className="est-btn est-btn-wa"
            href={whatsAppUrl(share.number, message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={15} /> Open WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
