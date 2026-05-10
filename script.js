function convertTemp() {
    let value = document.getElementById("tempValue").value;
    let type = document.getElementById("tempType").value;
    let output = document.getElementById("output");

    if (value === "") {
        output.innerHTML = "Please enter a value";
        return;
    }

    value = parseFloat(value);
    let c, f, k;

    if (type === "celsius") {
        f = (value * 9/5) + 32;
        k = value + 273.15;
        output.innerHTML = `${f.toFixed(2)} °F | ${k.toFixed(2)} K`;
    }
    else if (type === "fahrenheit") {
        c = (value - 32) * 5/9;
        k = c + 273.15;
        output.innerHTML = `${c.toFixed(2)} °C | ${k.toFixed(2)} K`;
    }
    else if (type === "kelvin") {
        c = value - 273.15;
        f = (c * 9/5) + 32;
        output.innerHTML = `${c.toFixed(2)} °C | ${f.toFixed(2)} °F`;
    }
}
