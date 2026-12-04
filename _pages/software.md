---
layout: computing
title: "Software"
permalink: /software/
---
<p>I'm interested in software architecture and infrastructure for complex computation. My work includes simulation systems, distributed computation and data foundations. At Arrival I worked on cloud HPC and engineering workflows; at Kallikor I work on an AI-native simulation platform.</p>
<h2>Programming languages</h2>
<p>Python is the language I use most in my current work, from typed application interfaces to simulation and data processing. My scientific computing background includes C, C++ and Fortran 90, working with parallel numerical software and MPI. I also use SQL for data analysis and have been exploring Rust through personal systems programming projects.</p>
<h2>Software architecture</h2>
<p>I'm particularly interested in how the structure of a problem should influence the structure of the software used to solve it. I favour small, explicit interfaces and keeping domain logic independent of infrastructure where practical.</p>
<ul>
  <li><strong>Domain modelling:</strong> domain-driven design, bounded contexts, domain types, invariants and explicit contracts.</li>
  <li><strong>Modular architecture:</strong> hexagonal (ports and adapters) architecture, composition, separation of concerns and dependency management.</li>
  <li><strong>Distributed and event-driven systems:</strong> typed messages, asynchronous execution, integration boundaries and observable behaviour.</li>
  <li><strong>Data architecture:</strong> data contracts, discoverability, provenance, analytical pipelines and reproducible transformations.</li>
</ul>
<h2>Computational engineering</h2>
<ul>
  <li><strong>HPC and distributed computing:</strong> MPI, cloud HPC, Linux, Kubernetes, parallel workloads and computational performance.</li>
  <li><strong>Simulation and scientific software:</strong> discrete-event simulation, model composition, computational fluid dynamics, adaptive numerical methods, verification and validation.</li>
  <li><strong>AI systems:</strong> provider-independent tooling, agent collaboration, context management and evidence-based evaluation.</li>
</ul>
<p>Application domains I have worked in include computational physics, engineering simulation and supply-chain modelling. I'm interested in the common architectural challenges of these domains: representing complex behaviour, executing computational workloads and making their results understandable and trustworthy.</p>
<h2>Selected projects</h2>
{% include computing-projects.html %}
<p><a href="https://github.com/aobeysekara">All public GitHub repositories</a>.</p>
<h2>Scientific software and rapid prototyping</h2>
{% include computing-prototypes.html %}
