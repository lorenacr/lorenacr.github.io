import EmailLink from './components/EmailLink';
import './App.css';

function App() {
    return (
        <>
            <header className="header">
                <a href="https://github.com/lorenacr/" target="_blank" rel="noreferrer">
                    <img src="/github.svg" className="logo" alt="GitHub profile" />
                </a>
                <h1>Lorena Rangel</h1>
                <p>Staff Software Engineer</p>
                <div className="links">
                    <a href="https://www.linkedin.com/in/lorena-rangel-uff/" target="_blank" rel="noreferrer">
                        LinkedIn
                    </a>
                    <span> | </span>
                    <EmailLink />
                </div>
            </header>

            <main>
                <section className="section">
                    <h2>About</h2>
                    <p>
                        I have over a decade of experience in software engineering, from modernizing
                        financial systems to shaping architecture across product teams. I work across
                        backend, frontend, and cloud infrastructure, with a focus on reliability,
                        performance, and maintainability.
                    </p>
                </section>

                <section className="section">
                    <h2>Professional Experience</h2>

                    <h3>Pilar — Staff Software Engineer</h3>
                    <p>September 2025 – December 2026 · Remote</p>
                    <p>
                        <strong>From client escalations to cross-team architecture.</strong> At Pilar, I worked at
                        two speeds. When a client issue needed urgent attention, I led the investigation and fix
                        across the Nuxt/Vue frontend and Python backend. For new initiatives, I worked with tech
                        leads and product partners to figure out where systems needed to connect, review RFCs,
                        and build prototypes to test ideas.
                    </p>
                    <p>
                        Some of the work happened below the surface. I analyzed MongoDB queries and data models
                        to improve performance and consistency, contributed to AWS infrastructure with Pulumi,
                        and improved monitoring with Datadog and CloudWatch. I also mentored engineers,
                        reviewed code, and conducted technical interviews.
                    </p>

                    <h3>Stone Payments — Senior Software Engineer</h3>
                    <p>November 2016 – September 2025 · Niterói, Brazil</p>
                    <p>
                        <strong>What happens when a card network rejects a transaction?</strong> At Stone, I helped
                        build a system to monitor those rejections. That work contributed to reducing financial
                        losses from <strong>BRL 5 million in 2018 to BRL 200,000 in 2024</strong>.
                    </p>
                    <p>
                        I spent six years in Clearing after working in MicroTEF and merchant affiliation.
                        Over four years, I led the reengineering of more than 10 legacy applications that supported
                        high-availability financial operations. The work included improving database performance
                        and transactional consistency, documenting systems and mentoring engineers so the
                        team could work independently.
                    </p>
                </section>

                <section className="section">
                    <h2>Technologies</h2>
                    <ul>
                        <li><strong>Languages and frameworks</strong> - C, C#, .NET, ASP.NET, Python, FastAPI, Flask, JavaScript, Vue, and Nuxt</li>
                        <li><strong>APIs and architecture</strong> - REST APIs, distributed systems, microservices, event-driven architecture, domain-driven design, Saga Pattern, and CQRS</li>
                        <li><strong>Databases</strong> - SQL Server, PostgreSQL, and MongoDB</li>
                        <li><strong>Messaging and streaming</strong> - RabbitMQ, Azure Event Hubs, SNS, SQS</li>
                        <li><strong>Cloud and infrastructure</strong> - AWS, Microsoft Azure, Pulumi, Docker, and Kubernetes</li>
                        <li><strong>CI/CD</strong> - Azure DevOps, ArgoCD, and Gitlab pipelines</li>
                        <li><strong>Observability</strong> - Datadog, Amazon CloudWatch, New Relic, Splunk, Grafana, and SolarWinds DPA (Database Performance Analyzer)</li>
                    </ul>
                </section>
            </main>
        </>
    );
}

export default App;
