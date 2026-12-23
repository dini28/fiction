const SelectionProcess = ({ process = [] }) => (
    <section className="hiring" aria-labelledby="hiring-title">
        <h2 id="hiring-title">How hiring works</h2>
        <ol>
            {process.map((step, index) => (
                <li key={step.title}>
                    <span aria-hidden="true">{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                </li>
            ))}
        </ol>
    </section>
);

export default SelectionProcess;
