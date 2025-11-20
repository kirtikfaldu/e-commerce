import React from "react";
import officeImage from "../../../assets/Image/office-plants.jpg";
import { Container, Row, Col, Button } from "react-bootstrap";

import "../HeroSection/HeroSection.css";


const HeroSection = () => {
  return (
    <section className="py-5">
      <Container>

        {/* Row 2: Text Left, Image Right */}
        <Row className="align-items-center">
          <Col md={6} className="order-md-2">
            <img
              src={officeImage}
              alt="Home Plants"
              className="img-fluid rounded"
            />
          </Col>
          <Col md={6} className="order-md-1">
            <h2>
              Plants for <em>homes</em>
            </h2>
            <p className="text-muted">
              Nulla facilisi. Phasellus volutpat, metus eget egestas mollis,
              lacus lacus blandit dui, id egestas quam mauris ut lacus. Sed in
              libero ut nibh placerat accumsan.
            </p>
            <Button variant="success">Explore More</Button>
          </Col>
        </Row>

      </Container>
    </section>
  );
};

export default HeroSection;
