
let info = [
   "Avengers (2012): Earth's mightiest heroes unite to stop Loki and save New York.",
  "Age of Ultron (2015): The Avengers fight Ultron, an AI created by Tony Stark.",
  "Infinity War (2018): Thanos collects the Infinity Stones to control the universe.",
  "Endgame (2019): The heroes travel through time for the final battle against Thanos."
];

let paragraph = document.getElementById('movie_info');
let index = 0;
function changeText(){
    paragraph.classList.add('fade');
    setTimeout(()=>{
        paragraph.innerHTML = info[index];
        index++;
        paragraph.classList.remove('fade');
        if(index === info.length){
            index = 0;
        }
    },500)
}

setInterval(changeText,5000);