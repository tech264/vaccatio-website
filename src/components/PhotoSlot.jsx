import { CameraIcon } from './Icons'

/* Shows the director's photo, or a dashed "photo goes here" slot until one is added.
   size="card" → homepage card, size="profile" → large portrait in the directors section. */
export default function PhotoSlot({ name, photo, size = 'card', className = '', style }) {
  const isCard = size === 'card'
  const box = isCard
    ? 'w-[132px] h-[164px] max-sm:w-[100px] max-sm:h-[124px] rounded-2xl gap-1.5 text-xs leading-[1.3]'
    : 'aspect-[4/5] rounded-[22px] gap-2.5 text-[15px] leading-[1.4]'

  return (
    <div className={`photo-slot ${box} ${className}`} style={style}>
      {photo ? (
        <img
          src={photo}
          srcSet={photo.endsWith('.webp') ? `${photo.replace(/\.webp$/, '-400.webp')} 400w, ${photo} 800w` : undefined}
          sizes={isCard ? '(max-width:620px) 100px, 132px' : '(max-width:1000px) 420px, 460px'}
          alt={name}
          width={isCard ? 400 : 800}
          height={isCard ? 500 : 1000}
          loading="lazy"
          decoding="async"
          className="object-top"
        />
      ) : isCard ? (
        <>
          <CameraIcon />
          <span>{name}<br />photo</span>
        </>
      ) : (
        <>
          <CameraIcon size={34} stroke={1.5} />
          <span>
            {name} photo<br />
            <small className="font-medium opacity-75">Portrait, 4:5</small>
          </span>
        </>
      )}
    </div>
  )
}
