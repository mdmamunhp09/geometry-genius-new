function calculateEllipseArea() {
    const A = getInputValueById('ellipseA');
    const B = getInputValueById('ellipseB');
    const area = Math.PI * A * B;
    
    displayArea('ellipseResult', area.toFixed(2));
}