// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");
const objects = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");


// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;
function getobject() {
    stage.className = "stage";

    for (const object of objects) {
        if (x === object.offsetLeft && y === object.offsetTop) {
            object.classList.add("big");
            stage.classList.add("open-" + object.id);
        } else {
            object.classList.remove("big");
        }
    }
}
function limit() {
    if (x < 0) {
        x = 0
    } else if (x > 740) {
        x = 740
    } else if (y < 0) {
        y = 0
    } else if (y > 440) {
        y = 440
    }
}
;
// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
        if (!event.key.includes("Arrow")) {
            return;
        }

        if (event.key === "ArrowUp") {
            y -= 10
        };
        if (event.key === "ArrowDown") {
            y += 10
        };
        if (event.key === "ArrowLeft") {
            x -= 10
        };
        if (event.key === "ArrowRight") {
            x += 10
        };

        limit();
        glass.style.left = x - 10 + "px";
        glass.style.top = y - 10 + "px";
        getobject()
        console.log(x, y);
};
    // b. update: change x and y


    // c. limit: don't let them leave the desk


    // d. move: put the glass at the new position
