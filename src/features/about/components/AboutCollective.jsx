const AboutCollective = ({ team = [] }) => (
    <section className="about-team" aria-labelledby="about-title">
        <div className="about-team-head">
            <h1 id="about-title">Who we are</h1>
            <p>
                Fiction is a focused game studio. Direction, sound, art, and engineering
                are owned by a small senior team.
            </p>
        </div>

        <ul className="about-team-list">
            {team.map((member) => (
                <li key={member.name}>
                    <div className="about-portrait" style={{ '--focus': member.focus }}>
                        <img src={member.avatar} alt={`Portrait of ${member.name}`} width="1024" height="1024" />
                    </div>
                    <h2>{member.name}</h2>
                    <p className="about-team-role">{member.role}</p>
                    <p>{member.bio}</p>
                </li>
            ))}
        </ul>
    </section>
);

export default AboutCollective;
