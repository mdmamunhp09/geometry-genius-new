function getInputValueById(inputFieldId) {
    const inputField = document.getElementById(inputFieldId).value;
    const inputFieldFloat = parseFloat(inputField);
    return inputField;
}

function displayArea(displayId, Area) {
    const display = document.getElementById(displayId);
    display.innerText = Area;
}

function calculateParallelogramArea() {
    const base = getInputValueById('parallelogramBase');
    const height = getInputValueById('parallelogramHeight');
    const area = base * height;
    displayArea('parallelogramResult', area);

}

function calculateParallelogramArea() {
    const base = getInputValueById('parallelogramBase');
    const height = getInputValueById('parallelogramHeight');
    const area = base * height;
    displayArea('parallelogramResult', area);

}

function calculateRhombusArea() {
    const d1 = getInputValueById('rhombusD1');
    const d2 = getInputValueById('rhombusD2');
    const area = 0.5 * d1 * d2;

    displayArea('rhombusResult', area);
}

function calculatePentagonArea() {
    const p = getInputValueById('pentagonP');
    const b = getInputValueById('pentagonB');
    const area = 0.5 * p * b;
    displayArea('pentagonResult', area);
}

