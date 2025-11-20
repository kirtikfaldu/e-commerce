// BlogPage.jsx
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import plant2 from '../../assets/Image/plant2.jpg';
import plant3 from '../../assets/Image/plant3.jpg';
import './BlogPage.css'; // Optional, if you have styles

const BlogPage = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const blogs = [
    {
      title: "Terracing Solo Is Awesome Solo",
      image: plant3,
      date: "Aug 10, 2025",
      link: "#",
    },
    {
      title: "3 Indoor Plants Are Good For Health",
      image: plant2,
      date: "Sep 01, 2025",
      link: "#",
    },
    {
      title: "What’s The Best Plant For Indoors?",
      image: plant2,
      date: "Aug 28, 2025",
      link: "#",
    },
  ];

  return (
    <div>
      {/* Banner */}
      <div
        className="py-5 text-center"
        style={{
          backgroundImage: `url(${plant3})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="display-5 text-white">Blogs</h1>

        <p><a href="/">Home</a> / Blogs</p>
      </div>

      {/* Show full blog if selected */}
      {selectedBlog && (
        <div className="container my-5">
          <h2>{selectedBlog.title}</h2>
          <p className="text-muted">{selectedBlog.date}</p>
          <img
            src={selectedBlog.image}
            alt={selectedBlog.title}
            className="img-fluid mb-3"
            style={{ maxHeight: '400px', objectFit: 'cover' }}
          />
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. This is the full article content for the selected blog.</p>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setSelectedBlog(null)}
          >
            ← Back to Blogs
          </button>
        </div>
      )}

      {/* Blog List and Sidebar - only show when no blog is selected */}
      {!selectedBlog && (
        <div className="container my-5">
          <div className="row">
            {/* Sidebar */}
            <div className="col-md-3 mb-4">
              <h5>Categories</h5>
              <ul className="list-group mb-4">
                <li className="list-group-item">All Plants</li>
                <li className="list-group-item">Indoor</li>
                <li className="list-group-item">Outdoor</li>
              </ul>

              <h5>Recent Posts</h5>
              {blogs.slice(0, 2).map((blog, index) => (
                <div className="d-flex mb-3" key={index}>
                  <img
                    src={blog.image}
                    alt=""
                    width="60"
                    height="60"
                    className="me-2"
                  />
                  <div>
                    <a href={blog.link}>{blog.title}</a>
                    <p className="small text-muted mb-0">{blog.date}</p>
                  </div>
                </div>
              ))}

              <h5>Tags</h5>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-secondary">Green</span>
                <span className="badge bg-secondary">Indoor</span>
                <span className="badge bg-secondary">Leafy</span>
              </div>
            </div>

            {/* Blog List */}
            <div className="col-md-9">
              <div className="row">
                {blogs.map((blog, index) => (
                  <div className="col-md-4 mb-4" key={index}>
                    <div className="card h-100">
                      <img
                        src={blog.image}
                        className="card-img-top"
                        alt="Blog"
                      />
                      <div className="card-body">
                        <p className="text-muted small">{blog.date}</p>
                        <h5 className="card-title">{blog.title}</h5>
                        <a
                          href="#"
                          className="btn btn-outline-success btn-sm"
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedBlog(blog);
                          }}
                        >
                          Read More
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-light text-center text-lg-start border-top py-4">
        <div className="container">
          <div className="row text-start">
            <div className="col-md-3 mb-3">
              <h6>Company</h6>
              <ul className="list-unstyled">
                <li><a href="#">About</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
            <div className="col-md-3 mb-3">
              <h6>Support</h6>
              <ul className="list-unstyled">
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div className="col-md-3 mb-3">
              <h6>Follow Us</h6>
              <div className="d-flex gap-3">
                <i className="bi bi-facebook"></i>
                <i className="bi bi-instagram"></i>
                <i className="bi bi-twitter"></i>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <h6>Subscribe</h6>
              <input type="email" className="form-control mb-2" placeholder="Email address" />
              <button className="btn btn-success btn-sm w-100">Subscribe</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogPage;
