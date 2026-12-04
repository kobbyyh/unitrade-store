    const cursor = document.querySelector(".cursor");
    const glow = document.querySelector(".cursor-glow");

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";

        glow.style.left = mouseX + "px";
        glow.style.top = mouseY + "px";

        // Create random particles
        const particle = document.createElement("div");
        particle.className = "particle";

        particle.style.left = mouseX + (Math.random() * 12 - 6) + "px";
        particle.style.top = mouseY + (Math.random() * 12 - 6) + "px";

        // Random particle sizes
        const size = Math.random() * 6 + 3;
        particle.style.width = size + "px";
        particle.style.height = size + "px";

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 800);
    });
