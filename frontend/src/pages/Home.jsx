function Home() {
  const featuredJobs = [
    {
      title: 'Senior Product Designer',
      company: 'PixelWave',
      location: 'Remote',
      type: 'Full-time',
    },
    {
      title: 'Software Engineer',
      company: 'BrightPath Labs',
      location: 'New York, NY',
      type: 'Hybrid',
    },
    {
      title: 'Marketing Manager',
      company: 'TalentSpring',
      location: 'San Francisco, CA',
      type: 'Full-time',
    },
    {
      title: 'Data Analyst',
      company: 'NovaTech',
      location: 'Austin, TX',
      type: 'Remote',
    },
    {
      title: 'HR Business Partner',
      company: 'Workstream',
      location: 'Chicago, IL',
      type: 'Contract',
    },
    {
      title: 'Frontend Developer',
      company: 'Luma Agency',
      location: 'Seattle, WA',
      type: 'Full-time',
    },
  ]

  const topCompanies = [
    'Technova',
    'AstraWorks',
    'LeapPoint',
    'HiveLab',
    'Elemental',
    'Axis Global',
  ]

  return (
    <main>
      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Hire smarter, work better</p>
          <h1>Find Your Dream Job Today</h1>
          <p className="hero-text">
            Explore top openings from leading employers and land the role that matches your ambition.
          </p>
          <div className="search-panel">
            <label>
              Job Title
              <input type="text" placeholder="e.g. Product Designer" />
            </label>
            <label>
              Location
              <input type="text" placeholder="e.g. New York, NY" />
            </label>
            <button type="button" className="search-button">
              Search Jobs
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <span>350+ new jobs</span>
            <h2>Launch your career with confidence</h2>
            <p>
              Join top companies hiring for modern roles across design, engineering, marketing, and operations.
            </p>
          </div>
        </div>
      </section>

      <section className="section featured-jobs" id="jobs">
        <div className="section-header">
          <div>
            <h2>Featured Jobs</h2>
            <p>Browse our curated selection of active roles.</p>
          </div>
          <div className="view-all">View all jobs</div>
        </div>
        <div className="job-grid">
          {featuredJobs.map((job) => (
            <article key={job.title + job.company} className="job-card">
              <div className="job-card-top">
                <span className="job-type">{job.type}</span>
                <h3>{job.title}</h3>
              </div>
              <p className="job-company">{job.company}</p>
              <p className="job-location">{job.location}</p>
              <button type="button" className="job-button">
                Apply now
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="section top-companies" id="companies">
        <div className="section-header">
          <div>
            <h2>Top Companies</h2>
            <p>Trusted employers actively hiring for high-growth talent.</p>
          </div>
        </div>
        <div className="company-grid">
          {topCompanies.map((company) => (
            <div key={company} className="company-card">
              <span>{company}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h3>About</h3>
            <p>JobPortal connects ambitious professionals with modern roles and companies worldwide.</p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>
              support@jobportal.com<br />+1 (800) 123-4567
            </p>
          </div>
          <div>
            <h3>Legal</h3>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
        <p className="footer-note">© 2026 JobPortal. All rights reserved.</p>
      </footer>
    </main>
  )
}

export default Home
