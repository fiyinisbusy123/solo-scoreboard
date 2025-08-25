let homeStore = document.getElementById("home-score")
let foulHStore = document.getElementById("foulh-score")
let guestStore = document.getElementById("guest-score")
let foulGStore = document.getElementById("foulg-score")
let homeScore = 0
let guestScore = 0
let foulHScore = 0
let foulGScore = 0

function increaseHomeOne() {
    homeScore += 1
    homeStore.textContent = homeScore
}

function increaseHomeTwo() {
    homeScore += 2
    homeStore.textContent = homeScore
}

function increaseHomeThree() {
    homeScore += 3
    homeStore.textContent = homeScore
}

function foulHOne() {
    foulHScore += 1
    foulHStore.textContent = foulHScore
}

function increaseGuestOne() {
    guestScore += 1
    guestStore.textContent = guestScore
}

function increaseGuestTwo() {
    guestScore += 2
    guestStore.textContent = guestScore
}

function increaseGuestThree() {
    guestScore += 3
    guestStore.textContent = guestScore
}

function foulGOne() {
    foulGScore += 1
    foulGStore.textContent = foulGScore
}

function resetGame() {
    homeScore = 0
    guestScore = 0
    foulHScore = 0
    foulGScore = 0
    
    homeStore.textContent = homeScore
    guestStore.textContent = guestScore
    foulHStore.textContent = foulHScore
    foulGStore.textContent = foulGScore
}
