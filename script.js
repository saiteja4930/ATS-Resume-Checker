document.getElementById("checkBtn").addEventListener("click", function () {
  const resumeText = document.getElementById("resumeInput").value;
  const results = document.getElementById("results");

  if (!resumeText.trim()) {
    results.innerHTML =
      "<p style='color:tomato;'> Please paste your resume text first!</p>";
    return;
  }

  let feedback = "<h3> Resume Analysis:</h3><ul>";

  // Example keyword checks (expand later)
  const keywords = ["experience", "skills", "education", "projects", "contact"];
  keywords.forEach((word) => {
    if (resumeText.toLowerCase().includes(word)) {
      feedback += `<li> Contains <strong>${word}</strong></li>`;
    } else {
      feedback += `<li> Missing <strong>${word}</strong></li>`;
    }
  });

  feedback += "</ul>";
  results.innerHTML = feedback;
});
