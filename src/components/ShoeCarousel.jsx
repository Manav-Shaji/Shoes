import { Button, Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";
const heroSlides = [
  {
    id: "running",
    category: "Running Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1800&h=900&q=85",
    imageAlt: "Red running shoe against a red studio background",
    eyebrow: "Made for momentum",
    title: "Find your next pace.",
    description:
      "Performance-ready comfort for the miles, workouts, and everyday in between.",
  },
  {
    id: "everyday",
    category: "Casual Shoes",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1800&h=900&q=85",
    imageAlt: "Minimal white sneaker photographed in a studio",
    eyebrow: "Everyday, elevated",
    title: "Comfort with character.",
    description:
      "Clean lines and easy-wearing designs that go wherever the day takes you.",
  },
  {
    id: "sport",
    category: "Sports Shoes",
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1800&h=900&q=85",
    imageAlt: "Sport shoe photographed against a neutral background",
    eyebrow: "Made to move",
    title: "Ready when you are.",
    description:
      "Supportive styles for training days and everything that follows.",
  },
];
function ShoeCarousel() {
  return (
    <section className="home-hero" aria-label="Featured footwear">
      <Carousel className="home-hero-carousel" interval={5000} pause="hover">
        {heroSlides.map((slide) => (
          <Carousel.Item key={slide.id}>
            <img
              className="home-hero-image"
              src={slide.image}
              alt={slide.imageAlt}
              fetchPriority={slide.id === "running" ? "high" : "auto"}
              loading={slide.id === "running" ? "eager" : "lazy"}
            />
            <div className="home-hero-shade" aria-hidden="true" />
            <Carousel.Caption className="home-hero-caption">
              <p className="home-hero-eyebrow">{slide.eyebrow}</p>
              <h1 className="home-hero-title">{slide.title}</h1>
              <p className="home-hero-description">{slide.description}</p>
              <div className="home-hero-actions">
                <Button as={Link} variant="light" to="/products">
                  Shop all products
                </Button>
                <Button
                  as={Link}
                  variant="outline-light"
                  to={`/categories/${encodeURIComponent(slide.category)}`}
                >
                  Shop {slide.category.toLowerCase()}
                </Button>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}
export default ShoeCarousel;
