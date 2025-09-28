
const colors = [
    "red", "blue", "green", "yellow", "purple", "orange", 
    "pink", "cyan", "lime", "magenta", "brown", "navy",
    "teal", "gold", "coral", "indigo", "crimson", "violet"
];


const colorTranslations = {
    "red": "אדום",
    "blue": "כחול", 
    "green": "ירוק",
    "yellow": "צהוב",
    "purple": "סגול",
    "orange": "כתום",
    "pink": "ורוד",
    "cyan": "כחול בהיר",
    "lime": "ירוק בהיר",
    "magenta": "מגנטה",
    "brown": "חום",
    "navy": "כחול כהה",
    "teal": "כחול ירוק",
    "gold": "זהב",
    "coral": "אלמוג",
    "indigo": "אינדיגו",
    "crimson": "אדום כהה",
    "violet": "סיגלית"
};
function createColorSquares() {
    const container = document.getElementById('colorsContainer');
    const selectedTextDiv = document.getElementById('selectedColorText');
    

    container.innerHTML = '';
    selectedTextDiv.innerHTML = '';
    selectedTextDiv.classList.remove('show');
    

    colors.forEach((color, index) => {
        const colorSquare = document.createElement('div');
        colorSquare.className = 'color-square appear';
        colorSquare.style.backgroundColor = color;
        colorSquare.style.animationDelay = `${index * 0.1}s`;
        
    
        colorSquare.addEventListener('click', function() {
            selectColor(color);
        });
        

        container.appendChild(colorSquare);
    });
}


function selectColor(color) {
    const selectedTextDiv = document.getElementById('selectedColorText');
    const hebrewColor = colorTranslations[color] || color;
    

    selectedTextDiv.innerHTML = `בחרת בצבע: ${hebrewColor}`;
    selectedTextDiv.classList.add('show');
    

    setTimeout(() => {
        selectedTextDiv.classList.remove('show');
    }, 2000);
}


document.addEventListener('DOMContentLoaded', function() {
    const createButton = document.getElementById('createColorsBtn');
    createButton.addEventListener('click', createColorSquares);
});


function resetGame() {
    const container = document.getElementById('colorsContainer');
    const selectedTextDiv = document.getElementById('selectedColorText');
    
    container.innerHTML = '';
    selectedTextDiv.innerHTML = '';
    selectedTextDiv.classList.remove('show');
}