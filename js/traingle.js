function calculateTriangle(){
    const baseField=document.getElementById('baseField');
    const baseValue=baseField.value;
    const baseFloat=parseFloat(baseValue);
    baseField.value='';

    const heightField=document.getElementById('heightField');
    const heightValue=heightField.value;
    const heightFloat=parseFloat(heightValue);
    heightField.value='';

    const triangleArea=0.5*baseFloat*heightFloat;
    const displayTriangleArea=document.getElementById('triangleArea');
    displayTriangleArea.innerText=triangleArea;
}