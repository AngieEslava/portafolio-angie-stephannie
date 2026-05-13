import './Modal.css'

function Modal({ obra, onClose }) {
  if (!obra) return null

  const getYoutubeId = (url) => {
    const match = url?.match(/(?:v=|youtu\.be\/)([^&?]+)/)
    return match ? match[1] : null
  }

  const getTiktokId = (url) => {
    const match = url?.match(/video\/(\d+)/)
    return match ? match[1] : null
  }

  const youtubeId = obra.video ? getYoutubeId(obra.video) : null
  const tiktokId = obra.videoTiktok ? getTiktokId(obra.videoTiktok) : null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <span className="modal-tipo">{obra.tipo}</span>
          <h2 className="modal-titulo">{obra.titulo}</h2>
        </div>

        {youtubeId && (
          <div className="modal-video">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title={obra.titulo}
              allowFullScreen
            />
          </div>
        )}

        {tiktokId && (
          <div className="modal-tiktok">
            <blockquote
              className="tiktok-embed"
              cite={obra.videoTiktok}
              data-video-id={tiktokId}
              style={{ maxWidth: '605px', minWidth: '325px' }}
            >
              <section></section>
            </blockquote>
            <script async src="https://www.tiktok.com/embed.js"></script>
          </div>
        )}
        
        {obra.galeria && obra.galeria.length > 0 && (
        <div className={`modal-galeria ${obra.galeria.length === 3 ? 'tres-en-linea' : ''}`}>
            {obra.galeria.map((foto, i) => (
            <img key={i} src={foto} alt={`${obra.titulo} ${i + 1}`} />
            ))}
        </div>
        )}

        <p className="modal-desc">{obra.descLarga || obra.desc}</p>

      </div>
    </div>
  )
}

export default Modal