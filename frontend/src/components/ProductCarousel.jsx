import { useState, useEffect } from 'react'
import './ProductCarousel.css'

const productImages = [
  {
    id: 1,
    name: 'Copper Sulfate Stone',
    title: 'Premium Grade',
    desc: 'Rough crystalline form • High purity • Direct mining quality',
    price: '₹ 354',
    unit: '/Kg',
    image: '/assets/products/copper-sulfate-stone.jpg',
    specs: 'Stone Form • Bulk Orders',
    form: 'Stone/Coarse Crystals',
  },
  {
    id: 2,
    name: 'Copper Sulphate Crystals',
    title: 'Most Popular Form',
    desc: 'Blue crystals • 98% Purity • Universal grade',
    price: '₹ 365',
    unit: '/Kg',
    image: '/assets/products/copper-sulphate-crystals.jpg',
    specs: 'Crystals • 25/50 Kg Bags',
    form: 'Crystals',
  },
  {
    id: 3,
    name: 'Copper Sulphate Granules',
    title: 'Fast Dissolving Form',
    desc: 'Granulated form • Quick dissolution • Easy handling',
    price: '₹ 125',
    unit: '/Kg',
    image: '/assets/products/copper-sulphate-granules.jpg',
    specs: 'Granules • 25/50 Kg Bags',
    form: 'Granules',
  },
  {
    id: 4,
    name: 'Copper Sulphates Powder',
    title: 'Fine Powder Form',
    desc: 'Finely ground • Fastest dissolving • Perfect for spray & additives',
    price: '₹ 230',
    unit: '/Kg',
    image: '/assets/products/copper-sulphates-powder.jpg',
    specs: 'Powder • 25/50 Kg Bags',
    form: 'Fine Powder',
  },
]

export default function ProductCarousel() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  const next = () => {
    setCurrent((prev) => (prev + 1) % productImages.length)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  const goTo = (index) => {
    setCurrent(index)
    setAutoplay(false)
    setTimeout(() => setAutoplay(true), 5000)
  }

  // Auto-rotate carousel
  useEffect(() => {
    if (!autoplay) return
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [autoplay])

  return (
    <div className="product-carousel">
      <div className="carousel-container">
        {/* Slides */}
        <div className="carousel-slides">
          {productImages.map((product, index) => (
            <div
              key={product.id}
              className={`carousel-slide ${index === current ? 'active' : ''}`}
            >
              <div className="slide-image">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x400?text=' + encodeURIComponent(product.name)
                  }}
                />
              </div>
              <div className="slide-content">
                <h3>{product.name}</h3>
                <p className="slide-title">{product.title}</p>
                <p className="slide-desc">{product.desc}</p>
                <div className="slide-price">
                  <span className="price-amount">{product.price}</span>
                  <span className="price-unit">{product.unit}</span>
                </div>
                <p className="slide-specs">📦 {product.specs}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button className="carousel-btn prev" onClick={prev} aria-label="Previous">
          ‹
        </button>
        <button className="carousel-btn next" onClick={next} aria-label="Next">
          ›
        </button>

        {/* Indicators */}
        <div className="carousel-indicators">
          {productImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === current ? 'active' : ''}`}
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Carousel Info */}
      <div className="carousel-info">
        <p>
          <strong>Competitive Pricing:</strong> All forms available with bulk discounts • GST Verified • Pan-India Delivery
        </p>
        <a href="/contact" className="info-link">Get Custom Quote for Your Needs →</a>
      </div>
    </div>
  )
}
