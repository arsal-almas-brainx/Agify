document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('verifyForm');
    const resultCard = document.getElementById('resultCard');
    const statusTitle = document.getElementById('statusTitle');
    const ageSubtitle = document.getElementById('ageSubtitle');
    const iconBox = document.getElementById('iconBox');
    const btn = document.getElementById('submitBtn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('userName').value.trim();
        if (!name) {
            alert("Please enter a name.");
            return;
        }

        btn.disabled = true;
        btn.innerText = "Analyzing...";
        resultCard.classList.add('d-none');

        try {
            const response = await fetch(`https://api.agify.io?name=${name}`);

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const data = await response.json();

            if (!data.age) {
                throw new Error("Invalid name");
            }

            resultCard.classList.remove('d-none');
            ageSubtitle.innerText = `Statistical Probability: ${data.age} years old`;

            if (data.age >= 18) {
                statusTitle.innerText = "Access Granted";
                statusTitle.style.color = "#198754";
                iconBox.innerText = "🛡️";
            } else {
                statusTitle.innerText = "Access Restricted";
                statusTitle.style.color = "#dc3545";
                iconBox.innerText = "⚠️";
            }

        } catch (err) {
            alert("Name not found. Please try another.");
        } finally {
            btn.disabled = false;
            btn.innerText = "Check Permissions";
        }
    });
});