console.log("Content script loaded");

chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "autofill") {
    fillForm();
  }
});

function fillForm() {
  const data = {
    name: "Smital Ghode",
    email: "smital@example.com",
    phone: "9876543210",
    skills: "Frontend Developer skilled in HTML, CSS, JavaScript, React"
  };

  const inputs = document.querySelectorAll("input, textarea");

  inputs.forEach((input) => {
    const labelText =
      (input.name + input.id + input.placeholder).toLowerCase();

    if (labelText.includes("name")) input.value = data.name;
    if (labelText.includes("email")) input.value = data.email;
    if (labelText.includes("phone") || labelText.includes("mobile"))
      input.value = data.phone;
    if (
      labelText.includes("skill") ||
      labelText.includes("experience") ||
      input.tagName === "TEXTAREA"
    )
      input.value = data.skills;

    // Trigger events (important)
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });

  alert("Form autofilled!");
}