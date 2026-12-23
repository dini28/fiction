const AboutMission = ({ manifesto, stats = [] }) => (
    <section className="about-mission">
        <h2>{manifesto.quote}</h2>
        <div className="about-mission-detail">
            <p>{manifesto.body}</p>
            <dl>
                {stats.map((stat) => (
                    <div key={stat.label}>
                        <dt>{stat.label}</dt>
                        <dd>{stat.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

export default AboutMission;
