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
      margin: 40px auto;
      padding: 0 20px;
      text-align: center;
      background: #f0f0f0;
    }
    h1 {
      margin-bottom: 20px;
    }
    .slider-container {
      margin: 20px 0;
      text-align: left;
    }
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
      color: #333;
    }
    input[type="range"] {
      width: 100%;
      margin: 0;
    }
    .color-display {
      margin: 30px auto;
      width: 150px;
      height: 150px;
      border-radius: 8px;
      border: 2px solid #ccc;
      box-shadow: 0 0 8px rgba(0,0,0,0.1);
    }
    .hex-code {
      margin-top: 15px;
      font-family: "Courier New", Courier, monospace;
      font-size: 1.2em;
      color: #222;
      background: #eaeaea;
      padding: 8px 12px;
      display: inline-block;
      border-radius: 4px;
      user-select: all;
      cursor: pointer;
      transition: background 0.3s;
    }
    .hex-code:hover {
      background: #d0d0d0;
    }
  </style>
</head>
<body>
  <h1>ColorMixer</h1>
  <div class="slider-container">
    <label for="redRange">Red: <span id="redValue">128</span></label>
    <input type="range" id="redRange" min="0" max="255" value="128" />
  </div>
  <div class="slider-container">
    <label for="greenRange">Green: <span id="greenValue">128</span></label>
    <input type="range" id="greenRange" min="0" max="255" value="128" />
  </div>
  <div class="slider-container">
    <label for="blueRange">Blue: <span id="blueValue">128</span></label>
    <input type="range" id="blueRange" min="0" max="255" value="128" />
  </div>
  <div class="color-display" id="colorDisplay"></div>
  <div class="hex-code" id="hexCode" title="Click to copy hex code">#808080</div>

  <script>
    // Entry point function
    function main() {
      // Get elements
      const redSlider = document.getElementById('redRange');
      const greenSlider = document.getElementById('greenRange');
      const blueSlider = document.getElementById('blueRange');

      const redValueLabel = document.getElementById('redValue');
      const greenValueLabel = document.getElementById('greenValue');
      const blueValueLabel = document.getElementById('blueValue');

      const colorDisplay = document.getElementById('colorDisplay');
      const hexCodeDisplay = document.getElementById('hexCode');

      // Convert RGB to hex string
      function rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => {
          const hex = x.toString(16);
          return hex.length === 1 ? '0' + hex : hex;
        }).join('');
      }

      // Update UI function
      function updateColor() {
        const r = Number(redSlider.value);
        const g = Number(greenSlider.value);
        const b = Number(blueSlider.value);

        // Update numeric labels next to sliders
        redValueLabel.textContent = r;
        greenValueLabel.textContent = g;
        blueValueLabel.textContent = b;

        // Compute hex color
        const hex = rgbToHex(r, g, b);

        // Update color display background
        colorDisplay.style.backgroundColor = hex;

        // Update hex code text
        hexCodeDisplay.textContent = hex;
      }

      // Copy hex code to clipboard on click
      hexCodeDisplay.addEventListener('click', () => {
        const text = hexCodeDisplay.textContent;
        navigator.clipboard.writeText(text).then(() => {
          hexCodeDisplay.textContent = 'Copied!';
          setTimeout(updateColor, 1000);
        }).catch(() => {
          // fallback alert if clipboard API is blocked
          alert('Press Ctrl+C to copy: ' + text);
        });
      });

      // Add event listeners to sliders
      [redSlider, greenSlider, blueSlider].forEach(slider => {
        slider.addEventListener('input', updateColor);
      });

      // Initial update
      updateColor();
    }

    // Run main after DOM content loaded
    window.addEventListener('DOMContentLoaded', main);
  </script>
</body>
</html>
```