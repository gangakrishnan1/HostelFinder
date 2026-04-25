import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <header className="hero text-white py-5">
        <div className="container py-4">
          <h1 className="display-5 fw-bold">Find, Compare and Book the Best Hostels</h1>
          <p className="lead col-lg-8">HostelHub helps students and professionals discover hostels with verified facilities, smart filters, map visibility, and secure booking workflows.</p>
          <div className="d-flex gap-2 flex-wrap mt-3">
            <Link className="btn btn-light btn-lg" to="/hostels">Explore Hostels</Link>
            <Link className="btn btn-outline-light btn-lg" to="/register">Get Started</Link>
          </div>
        </div>
      </header>

      <main className="container py-5">
        <section className="row g-3 mb-4">
          <div className="col-md-4"><div className="card border-0 shadow-sm p-3 h-100"><h5>Smart Discovery</h5><p className="mb-0 text-muted">Search by city, area, and nearby colleges with rich filters and sorting.</p></div></div>
          <div className="col-md-4"><div className="card border-0 shadow-sm p-3 h-100"><h5>Map + Directions</h5><p className="mb-0 text-muted">View all hostels on map and open location directly in Google Maps.</p></div></div>
          <div className="col-md-4"><div className="card border-0 shadow-sm p-3 h-100"><h5>Role-Based Platform</h5><p className="mb-0 text-muted">Users can book and review; Admins can manage hostels and bookings.</p></div></div>
        </section>

        <section className="card border-0 shadow-sm p-4">
          <h4>Why HostelHub?</h4>
          <p className="text-muted mb-0">From discovery to booking to management, HostelHub provides a complete hostel ecosystem with modern UI, secure authentication, and scalable workflows.</p>
        </section>
      </main>
    </div>
  );
}
