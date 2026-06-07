// NAVBAR MENU

let menuBtn = document.querySelector(".menu-btn")
let navLinks = document.querySelector(".nav-links")

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active")
})

// HERO BUTTON

let journeyBtn = document.querySelector("#journeyBtn")

journeyBtn.addEventListener("click", () => {
    document.querySelector("#symbols").scrollIntoView({
        behavior: "smooth"
    })
})


let btn = document.querySelector("#sub")

btn.addEventListener("click", () => {

let input = document.querySelector("#date").value

let date = new Date(input).getDate()

let month = new Date(input).getMonth()

let cards = document.querySelectorAll(".card")

function highlight(index){

cards.forEach((card)=>{

card.style.backgroundColor = "white"

})

cards[index].style.backgroundColor = "lavender"

}


// Aries
if ((month==2 && date>=21) || (month==3 && date<=19)) {

highlight(0)

}

// Taurus
else if ((month==3 && date>=20) || (month==4 && date<=20)) {

highlight(1)

}

// Gemini
else if ((month==4 && date>=21) || (month==5 && date<=20)) {

highlight(2)

}

// Cancer
else if ((month==5 && date>=21) || (month==6 && date<=22)) {

highlight(3)

}

// Leo
else if ((month==6 && date>=23) || (month==7 && date<=22)) {

highlight(4)

}

// Scorpio
else if ((month==9 && date>=23) || (month==10 && date<=21)) {

highlight(5)

}

// Sagittarius
else if ((month==10 && date>=22) || (month==11 && date<=21)) {

highlight(6)

}

// Libra
else if ((month==8 && date>=23) || (month==9 && date<=22)) {

highlight(7)

}

// Capricorn
else if ((month==11 && date>=22) || (month==0 && date<=19)) {

highlight(8)

}

// Aquarius
else if ((month==0 && date>=20) || (month==1 && date<=18)) {

highlight(9)

}

// Pisces
else if ((month==1 && date>=19) || (month==2 && date<=20)) {

highlight(10)

}

})
const zodiacData = {
  aries: {
    name: "Aries",
    date: "21 March – 19 April",
    trait: "Bold, confident, energetic 🔥",
    description: "Aries are natural leaders. They are full of energy, courage, and love taking initiative."
  },

  taurus: {
    name: "Taurus",
    date: "20 April – 20 May",
    trait: "Patient, loyal, calm 🌿",
    description: "Taurus people are stable, reliable, and value comfort and security in life."
  },

  gemini: {
    name: "Gemini",
    date: "21 May – 20 June",
    trait: "Curious, smart, talkative 💬",
    description: "Geminis are intelligent, social, and love communicating with others."
  },

  cancer: {
    name: "Cancer",
    date: "21 June – 22 July",
    trait: "Emotional, caring, protective ❤️",
    description: "Cancer signs are deeply emotional and very caring towards family and friends."
  },

  leo: {
    name: "Leo",
    date: "23 July – 22 August",
    trait: "Confident, strong, leader 🦁",
    description: "Leos love attention and naturally shine in leadership roles."
  },

  virgo: {
    name: "Virgo",
    date: "23 August – 22 September",
    trait: "Smart, practical, detail-oriented 📋",
    description: "Virgos are perfectionists who focus on details and logic."
  },

  libra: {
    name: "Libra",
    date: "23 September – 22 October",
    trait: "Balanced, fair, social ⚖️",
    description: "Libras love harmony, peace, and fairness in relationships."
  },

  scorpio: {
    name: "Scorpio",
    date: "23 October – 21 November",
    trait: "Intense, passionate, mysterious 🦂",
    description: "Scorpios are strong-willed, emotional, and very passionate people."
  },

  sagittarius: {
    name: "Sagittarius",
    date: "22 November – 21 December",
    trait: "Adventurous, optimistic, free 🏹",
    description: "Sagittarius people love freedom, travel, and exploring new things."
  },

  capricorn: {
    name: "Capricorn",
    date: "22 December – 19 January",
    trait: "Disciplined, hardworking, ambitious 🏔️",
    description: "Capricorns are goal-oriented and very hardworking individuals."
  },

  aquarius: {
    name: "Aquarius",
    date: "20 January – 18 February",
    trait: "Creative, independent, unique 💡",
    description: "Aquarius people are innovative thinkers and love being different."
  },

  pisces: {
    name: "Pisces",
    date: "19 February – 20 March",
    trait: "Dreamy, kind, artistic 🌊",
    description: "Pisces are emotional, artistic, and very compassionate people."
  }
}
let cards = document.querySelectorAll(".card")

cards.forEach((card) => {
  card.addEventListener("click", () => {

    let title = card.querySelector("h3").innerText.toLowerCase()

    let data = zodiacData[title]

    let para = card.querySelector("p")
para.style.color=""
    para.textContent =
      "Name: " + data.name + "\n" +
      "Date: " + data.date + "\n" +
      "Trait: " + data.trait + "\n" +
      "Description: " + data.description

  })
})

// PLAN BUTTONS

let planBtns = document.querySelectorAll(".select-btn")

planBtns.forEach((btn)=>{

    btn.addEventListener("click", ()=>{

        alert("Subscription feature coming soon 🚀")
    })
})