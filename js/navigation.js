export function openFeatures() {
    const allElem = document.querySelectorAll('.elem');
    const allfullElem = document.querySelectorAll('.fullElem');
    const allBackBtn = document.querySelectorAll('.fullElem .back');

    allElem.forEach((elem) => {
        elem.addEventListener("click", () => {
            allfullElem[elem.id].style.display = "block";
        });
    });

    allBackBtn.forEach((back) => {
        back.addEventListener("click", () => {
            allfullElem[back.id].style.display = "none";
        });
    });
}

openFeatures();
