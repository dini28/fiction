import './FictionProtocol.css';

const FictionProtocol = ({ principles = [] }) => (
    <section className="about-principles" aria-labelledby="about-principles-title">
        <h2 id="about-principles-title">What we stand by</h2>
        <ul>
            {principles.map((item) => (
                <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                </li>
            ))}
        </ul>
    </section>
);

export default FictionProtocol;
