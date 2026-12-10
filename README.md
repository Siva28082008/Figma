# Figma
Ex08 Event Registration Web Application
## Name:SIVA K
## Ref.no:26010356
## Date:03-12-2026
AIM:
To design, develop and deploy a web application for event registration using Figma UI tool.

UI DESIGN TOOL:
Figma

DESIGN STEPS:
Step 1:
Use frames to represent screens or sections.

Step 2:
Add column grids for consistent spacing and alignment.

Step 3:
Insert shapes, text, buttons, and icons.

Step 4:
Use Auto Layout for flexible, responsive design.

Step 5:
Define color, text, and effect styles globally for consistency.

Step 6:
Name layers logically and group related elements.

Step 6:
Link frames to show navigation or interactions.

Step 7:
Select the specific frame while generating code using Anima plugin.

## CODE:
<!DOCTYPE html>
<html>
<head>
    <title>Event Registration</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">

    <h1>Event Registration</h1>

    <form id="eventForm">

        <label>Full Name</label>
        <input type="text" required>

        <label>Email</label>
        <input type="email" required>

        <label>Phone Number</label>
        <input type="tel" required>

        <label>Select Event</label>
        <select required>
            <option value="">Choose Event</option>
            <option>Hackathon</option>
            <option>Workshop</option>
            <option>Technical Quiz</option>
        </select>

        <button type="submit">Register</button>

    </form>

    <p id="message"></p>

</div>

<script src="script.js"></script>

</body>
</html>
document.getElementById("eventForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").innerText =
        "Registration Successful!";

    this.reset();
});
body {
    font-family: Arial, sans-serif;
    background: #e8eeff;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
}

.container {
    background: white;
    padding: 30px;
    width: 350px;
    max-width: 85%;
    border-radius: 12px;
    box-shadow: 0 4px 15px #cccccc;
}

h1 {
    text-align: center;
    color: #333;
    font-size: 25px;
}

input, select {
    width: 100%;
    padding: 10px;
    margin: 8px 0 15px;
    box-sizing: border-box;
    border: 1px solid #ccc;
    border-radius: 5px;
}

button {
    width: 100%;
    padding: 12px;
    background: #405de6;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

#message {
    color: green;
    text-align: center;
}

## OUTPUT:
<img width="978" height="634" alt="image" src="https://github.com/user-attachments/assets/101507b3-8ccb-4399-8e41-3516bfb07599" />

RESULT:
The program to design, develop and deploy a web application for event registration using Figma UI tool is completed successfully.
