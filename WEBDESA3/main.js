const slider = document.getElementById('slider');
const plutoshrink = document.getElementById('plutoshrink');
slider.addEventListener('input', () => { //listens for an input on the slider
	plutoshrink.style.width = slider.value + 'px'; //
})

function changeimage(id, question, answer) {
	const quizcard = document.getElementById(id); //Finds the image element by the ID
	quizcard.addEventListener('click', () => {
		if(quizcard.src.includes(question)) {
			quizcard.src = answer; //changing question card with answer card
		} else {
			quizcard.src = question; // Ensures that if there is no answer found, nothing changes, there will be no change
		}
	})
}
//defining the question and answer depending on the id
//changeimage(id, question, answer)
changeimage('quiz1', 'images/Quiz1.svg', 'images/Answer1.svg');
changeimage('quiz2', 'images/Quiz2.svg', 'images/Answer2.svg');
changeimage('quiz3', 'images/Quiz3.svg', 'images/Answer3.svg');
changeimage('quiz4', 'images/Quiz4.svg', 'images/Answer4.svg');
changeimage('quiz5', 'images/Quiz5.svg', 'images/Answer5.svg');
changeimage('quiz6', 'images/Quiz6.svg', 'images/Answer6.svg');
const button = document.getElementById('but1')
const button2 = document.getElementById('but2')
const button3 = document.getElementById('but3')
const para1 = document.getElementById('fact1')
const para2 = document.getElementById('fact2')
const para3 = document.getElementById('fact3')

function showtext(appear) {
	para1.hidden = true; //hides all of the paragraphs
	para2.hidden = true;
	para3.hidden = true;
	appear.hidden = false; //the button that was clicked is ran through this function and is shown
}
but1.addEventListener('click', () => { //listens for the button to be clicked
	showtext(para1)
})
but2.addEventListener('click', () => {
	showtext(para2)
})
but3.addEventListener('click', () => {
	showtext(para3)
})
gsap.registerPlugin(ScrollTrigger); //initiate the plugin
const earth = document.querySelector('.earthicon')
	// Defining the velocity and rotation as a variable
let velocity = 0;
let rotation = 0;
ScrollTrigger.create({ //creating the scroll trigger
	onUpdate: (self) => {
		velocity = self.getVelocity() / 800; //controlling the velocity by returning it as a px/second measurement and dividing it
		rotation += velocity; //rotation being controlled by the speed of the scroll
		gsap.to(earth, { //defining the animation properties
			rotation,
			transformOrigin: "50% 50%",
				ease: "power1.out",
				duration: 0.2
		});
	}
})