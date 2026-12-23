const AboutTimeline = ({ timeline = [] }) => (
    <section className="about-timeline" aria-labelledby="about-timeline-title">
        <h2 id="about-timeline-title">How we got here</h2>
        <ol>
            {timeline.map((item) => (
                <li key={item.year}>
                    <h3>
                        <span>{item.year}</span> {item.title}
                    </h3>
                    <p>{item.event}</p>
                </li>
            ))}
        </ol>
    </section>
);

export default AboutTimeline;
