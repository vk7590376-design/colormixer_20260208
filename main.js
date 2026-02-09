```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>ColorMixer</title>
<style>
  body {
    font-family: Arial, sans-serif;
    max-width: 400px;
    margin: 2rem auto;
    text-align: center;
  }
  .slider-container {
    margin: 1rem 0;
  }
  label {
    display: block;
    margin-bottom: 0.3rem;
  }
  input[type="range"] {
    width: 100%;
  }
  #colorDisplay {
    margin-top: 2rem;
    height: 100px;
    border-radius: 8px;
    border: 1px solid #ccc;
  }
  #hexCode {
    margin-top: 1rem;
    font-weight: bold;
    font-family: monospace;
    font-size: 1.2rem;
  }
</style>
</head>
<body>

<h1>ColorMixer</h1>

<div class="slider-container">
  <label for="redRange">Red: <span id="redVal">128</span></label>
  <input type="range" id="redRange" min="0" max="255" value="128" />
</div>

<div class="slider-container">
  <label for="greenRange">Green: <span id="greenVal">128</span></label>
  <input type="range" id="greenRange" min="0" max="255" value="128" />
</div>

<div class="slider-container">
  <label for="blueRange">Blue: <span id="blueVal">128</span></label>
  <input type="range" id="blueRange" min="0" max="255" value="128" />
</div>

<div id="colorDisplay"></div>
<div id="hexCode"></div>

<script>
// Main entry point
function main() {
  // Get references to DOM elements
  const redSlider = document.getElementById('redRange');
  const greenSlider = document.getElementById('greenRange');
  const blueSlider = document.getElementById('blueRange');

  const redVal = document.getElementById('redVal');
  const greenVal = document.getElementById('greenVal');
  const blueVal = document.getElementById('blueVal');

  const colorDisplay = document.getElementById('colorDisplay');
  const hexCode = document.getElementById('hexCode');

  // Update color display and hex code
  function updateColor() {
    const r = parseInt(redSlider.value);
    const g = parseInt(greenSlider.value);
    const b = parseInt(blueSlider.value);

    // Update sliders' numeric display
    redVal.textContent = r;
    greenVal.textContent = g;
    blueVal.textContent = b;

    // Convert RGB to hex string
    const hex = rgbToHex(r, g, b);

    // Update color box background and hex text
    colorDisplay.style.backgroundColor = `rgb(${r},${g},${b})`;
    hexCode.textContent = hex;
  }

  // Converts RGB components to hex string, e.g. #AABBCC
  function rgbToHex(r, g, b) {
    const toHex = c => c.toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  // Attach event listeners to sliders
  redSlider.addEventListener('input', updateColor);
  greenSlider.addEventListener('input', updateColor);
  blueSlider.addEventListener('input', updateColor);

  // Initial update
  updateColor();
}

// Run main after DOM is loaded
window.addEventListener('DOMContentLoaded', main);
</script>

</body>
</html>
```