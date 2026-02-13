function generateCurriculum() {

    const program = document.getElementById("programName").value;
    const level = document.getElementById("level").value;
    const industry = document.getElementById("industry").value;

    if (!program || !industry) {
        alert("Please fill all required fields.");
        return;
    }

    const outputDiv = document.getElementById("output");

    const curriculum = `
        <h2>${program} (${level})</h2>
        <p><strong>Industry Focus:</strong> ${industry}</p>

        <div class="course">
            <h3>Course 1: Fundamentals of ${industry}</h3>
            <p><strong>Topics:</strong> Introduction, Core Concepts, Industry Applications</p>
            <p><strong>Learning Outcomes:</strong> Understand core principles and real-world usage.</p>
        </div>

        <div class="course">
            <h3>Course 2: Advanced ${industry} Systems</h3>
            <p><strong>Topics:</strong> System Design, Implementation, Case Studies</p>
            <p><strong>Learning Outcomes:</strong> Design and develop industry-ready solutions.</p>
        </div>

        <div class="course">
            <h3>Course 3: Industry Integration & Capstone</h3>
            <p><strong>Topics:</strong> Project Development, Deployment Strategies</p>
            <p><strong>Learning Outcomes:</strong> Build and present a real-world project aligned with industry standards.</p>
        </div>
    `;

    outputDiv.innerHTML = curriculum;
}
