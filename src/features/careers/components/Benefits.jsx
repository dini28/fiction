const Benefits = ({ benefits = [] }) => (
    <section className="benefits" aria-labelledby="benefits-title">
        <h2 id="benefits-title">What you get</h2>
        <ul>
            {benefits.map((benefit) => (
                <li key={benefit.title}>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.desc}</p>
                </li>
            ))}
        </ul>
    </section>
);

export default Benefits;
