
const powerButton = document.querySelector("#powerButton");
const scene = document.querySelector("#scene");
const status = document.querySelector("#status");
const hint = document.querySelector("#hint");

// Listen for button clicks

powerButton.addEventListener("click", function () {

  // Switch between ON and OFF

  const isOn = scene.classList.toggle("is-on");

  // Update the interface

  if (isOn) {

    status.innerHTML = "<i></i> SYSTEM ONLINE";
    hint.textContent = "MOVE YOUR CURSOR TO GUIDE THE LIGHT ✦";

    powerButton.setAttribute("aria-label", "Turn flashlight off");
    powerButton.setAttribute("aria-pressed", "true");

  } else {

    status.innerHTML = "<i></i> SYSTEM SLEEPING";
    hint.textContent = "TAP THE POWER BUTTON TO BEGIN";

    powerButton.setAttribute("aria-label", "Turn flashlight on");
    powerButton.setAttribute("aria-pressed", "false");

  }

});
