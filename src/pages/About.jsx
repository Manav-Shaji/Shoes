import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
function About() {
  return (
    <main className="support-page">
      <Container>
        <section className="support-hero" aria-labelledby="about-heading">
          <div>
            <p className="section-eyebrow">About Urban Step</p>
            <h1 id="about-heading">Shoes for every stride.</h1>
          </div>
          <p className="support-hero-copy">
            Urban Step brings together dependable running, training, casual,
            and everyday footwear in one curated collection.
          </p>
        </section>
        <section className="about-story" aria-labelledby="story-heading">
          <div className="about-story-heading">
            <p className="section-eyebrow">Our approach</p>
            <h2 id="story-heading">Built around comfort, movement, and style.</h2>
          </div>
          <div className="about-story-copy">
            <p>
              We believe a great pair of shoes should feel easy from the first
              step. Our selection focuses on versatile silhouettes, considered
              materials, and a range of styles for different daily routines.
            </p>
            <p>
              From a focused training session to a relaxed day in the city,
              explore footwear designed to fit your pace and complete the look.
            </p>
          </div>
        </section>
        <section className="about-values" aria-label="What matters to us">
          <article className="about-value-card">
            <span>01</span>
            <h3>Comfort first</h3>
            <p>Supportive options selected for wearability throughout the day.</p>
          </article>
          <article className="about-value-card">
            <span>02</span>
            <h3>Everyday style</h3>
            <p>Clean, versatile designs that work across a changing routine.</p>
          </article>
          <article className="about-value-card">
            <span>03</span>
            <h3>Clear selection</h3>
            <p>Simple product details to help you compare and choose with confidence.</p>
          </article>
        </section>
        <section className="support-cta" aria-labelledby="about-cta-heading">
          <Row className="align-items-center g-4">
            <Col lg={8}>
              <p className="section-eyebrow">Explore the collection</p>
              <h2 id="about-cta-heading">Find your next pair.</h2>
            </Col>
            <Col lg={4} className="text-lg-end">
              <Button as={Link} variant="primary" to="/products">
                Shop all products
              </Button>
            </Col>
          </Row>
        </section>
      </Container>
    </main>
  );
}
export default About;
