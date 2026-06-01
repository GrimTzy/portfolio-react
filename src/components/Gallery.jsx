import Card from './Card'

const IMAGES = [
  { src: '/Gallery1.jpg', alt: 'Gallery photo 1' },
  { src: '/Gallery2.jpg', alt: 'Gallery photo 2' },
  { src: '/Gallery3.jpg', alt: 'Gallery photo 3' },
  { src: '/Gallery4.jpg', alt: 'Gallery photo 4' },
  { src: '/Gallery5.jpg', alt: 'Gallery photo 5' },
  { src: '/Gallery6.jpg', alt: 'Gallery photo 6' },
  { src: '/Gallery7.jpg', alt: 'Gallery photo 7' },
]

export default function Gallery() {
  return (
    <Card>
      <h2 className="card-title">
        <span className="card-icon" aria-hidden="true">▤</span> Gallery
      </h2>
      <div className="gallery-marquee">
        <div className="gallery-track">
          {IMAGES.map(img => (
            <div className="gallery-item" key={img.src}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {IMAGES.map(img => (
            <div className="gallery-item" aria-hidden="true" key={img.src + '-dup'}>
              <img src={img.src} alt="" />
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
