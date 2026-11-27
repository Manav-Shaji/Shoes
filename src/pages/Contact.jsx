import { Col, Container, Form, Row } from "react-bootstrap";
import { BsEnvelope, BsGeoAlt, BsTelephone } from "react-icons/bs";

function Contact() {
  return (
    <main className="support-page">
      <Container>
        <section className="support-hero" aria-labelledby="contact-heading">
          <div>
            <p className="section-eyebrow">Contact</p>
            <h1 id="contact-heading">How can we help?</h1>
          </div>
          <p className="support-hero-copy">
            Questions about a style, size, or your account? Send us a message
            and our team will be glad to help.
          </p>
        </section>

        <Row className="contact-layout g-4 g-lg-5">
          <Col lg={5}>
            <section className="contact-information" aria-labelledby="contact-info-heading">
              <p className="section-eyebrow">Get in touch</p>
              <h2 id="contact-info-heading">Contact information</h2>
              <address className="contact-details">
                <a href="mailto:hello@shoestore.com">
                  <BsEnvelope aria-hidden="true" />
                  <span>
                    <small>Email</small>
                    hello@shoestore.com
                  </span>
                </a>
                <a href="tel:+919876543210">
                  <BsTelephone aria-hidden="true" />
                  <span>
                    <small>Phone</small>
                    +91 98765 43210
                  </span>
                </a>
                <div>
                  <BsGeoAlt aria-hidden="true" />
                  <span>
                    <small>Location</small>
                    Kerala, India
                  </span>
                </div>
              </address>
            </section>
          </Col>
          <Col lg={7}>
            <section className="contact-form-panel" aria-labelledby="message-heading">
              <h2 id="message-heading">Send a message</h2>
              <Form className="contact-form">
                <Row className="g-3">
                  <Col sm={6}>
                    <Form.Group controlId="contact-name">
                      <Form.Label>Name</Form.Label>
                      <Form.Control type="text" placeholder="Your name" />
                    </Form.Group>
                  </Col>
                  <Col sm={6}>
                    <Form.Group controlId="contact-email">
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="you@example.com" />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group controlId="contact-subject">
                      <Form.Label>Subject</Form.Label>
                      <Form.Control type="text" placeholder="What is this about?" />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <Form.Group controlId="contact-message">
                      <Form.Label>Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        placeholder="Tell us how we can help"
                      />
                    </Form.Group>
                  </Col>
                  <Col xs={12}>
                    <button type="submit" className="btn btn-primary contact-submit">
                      Send message
                    </button>
                  </Col>
                </Row>
              </Form>
            </section>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Contact;
