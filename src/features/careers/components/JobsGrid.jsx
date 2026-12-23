import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { getApplyLink } from '../../../services/careers';
import { socialLinks } from '../../../data/socialLinks';

const Job = ({ job }) => {
    const applyLink = getApplyLink(job.title);

    return (
        <details className="job">
            <summary>
                <h3>
                    {job.title}
                    {job.status && <span className="job-status">{job.status}</span>}
                </h3>
                <p>{job.dept}</p>
                <p>{job.loc}</p>
                <p>{job.type}</p>
                <FontAwesomeIcon icon={faPlus} className="job-toggle" />
            </summary>

            <div className="job-body">
                <p className="job-desc">{job.description}</p>
                <div>
                    <h4>What you'll do</h4>
                    <ul>
                        {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </div>
                <div>
                    <h4>What you'll need</h4>
                    <ul>
                        {job.requirements.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </div>
                {applyLink ? (
                    <a href={applyLink} className="job-apply">Apply by email</a>
                ) : (
                    <p className="job-notice">
                        <strong>Applications aren't open yet.</strong>{' '}
                        Until then, ask about this role on{' '}
                        <a href={socialLinks.discord} target="_blank" rel="noopener noreferrer">Discord</a>.
                    </p>
                )}
            </div>
        </details>
    );
};

const JobsGrid = ({ jobs = [] }) => (
    <section className="jobs" aria-labelledby="jobs-title">
        <h2 id="jobs-title">{jobs.length} open roles</h2>
        <div className="jobs-list">
            {jobs.map((job) => <Job key={job.id} job={job} />)}
        </div>
    </section>
);

export default JobsGrid;
