document.addEventListener("DOMContentLoaded", () => {
    const messages = [
        "Hi Dashie!",
        "I'm sorry for what I did. I didn't mean to hurt you, and broke your trust. I feel terrible. Let me make it right. can you forgive me?",
        "can we be bati?",
        "please?",
        "pretty please?",
        "still no?",
        "no pa rin?",
        "sorryyy"
    ];
    const gifs = [
        "./img/hello.gif",
        "./img/cat1.gif",
        "./img/cat2.gif",
        "./img/cat3.gif",
        "./img/cat4.gif",
        "./img/cat5.gif",
        "./img/cat6.gif",
        "./img/cat7.gif"
    ];
    const confirmGifSrc = "./img/cathappy.gif"; // renamed for clarity
    let currentIndex = 1; // Start from the second message and GIF
    const clickMeButton = document.getElementById("clickMe");
    const messageContainer = document.getElementById("message");
    const apologyGif = document.getElementById("apologyGif"); // fixed id
    const confirmGif = document.getElementById("confirmGif"); // actual element
    const yesButton = document.getElementById("yes");
    const noButton = document.getElementById("no");
    // Hide buttons initially
    yesButton.style.display = "none";
    noButton.style.display = "none";
    // Add fade-in and fade-out effect
    apologyGif.style.transition = "opacity 0.5s ease-in-out";
    apologyGif.style.opacity = 1;

    // Show the first message and GIF initially
    messageContainer.textContent = messages[0];
    apologyGif.src = gifs[0];

    clickMeButton.addEventListener("click", () => {
        displayMessageAndGif();
        yesButton.style.display = "inline-block";
        noButton.style.display = "inline-block";
        clickMeButton.style.display = "none"; // Hide the button after the first click
    });

    noButton.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % messages.length;
        displayMessageAndGif();
        // Move the "NO" button randomly
        noButton.style.position = "absolute";
        noButton.style.top = `${Math.random() * 80 + 10}%`;
        noButton.style.left = `${Math.random() * 80 + 10}%`;
        // Enlarge the YES button
        yesButton.style.transform = "scale(1.2)";
    });

    yesButton.addEventListener("click", () => {
        messageContainer.textContent = "Thank you for forgiving me!";
        apologyGif.src = ""; // clear current gif
        confirmGif.src = confirmGifSrc; // show confirm gif
        yesButton.style.display = "none";
        noButton.style.display = "none";
    });

    function displayMessageAndGif() {
        // Fade out the GIF
        apologyGif.style.opacity = 0;
        setTimeout(() => {
            // Change the message and GIF after fade-out
            messageContainer.textContent = messages[currentIndex];
            apologyGif.src = gifs[currentIndex];
            // Fade in the GIF
            apologyGif.style.opacity = 1;
        }, 500); // Match the transition duration
    }
});
