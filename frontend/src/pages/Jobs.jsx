function Jobs() {
  const jobs = [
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

  const companies = ['Technova', 'AstraWorks', 'LeapPoint', 'HiveLab', 'Elemental', 'Axis Global']

  return (
    <main>
      <section className="section featured-jobs">
        <div className="section-header">
          <div>
            <h2>Available Jobs</h2>
            <p>Browse current openings across product, engineering, operations, and marketing.</p>
          </div>
        </div>
        <div className="job-grid">
          {jobs.map((job) => (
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

      <section className="section top-companies">
        <div className="section-header">
          <div>
            <h2>Top Companies</h2>
            <p>These employers are actively hiring talent right now.</p>
          </div>
        </div>
        <div className="company-grid">
          {companies.map((company) => (
            <div key={company} className="company-card">
              <span>{company}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Jobs
