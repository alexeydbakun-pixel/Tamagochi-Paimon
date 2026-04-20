let food = 0;
let sleep = 0;
let happy = 0;
let score = 0;
let schetchuck 

function updateButtons() {
    if (score >=10) {
     document.getElementById("onigiri").classList.remove("locked");
     document.getElementById("podyshka").classList.remove("locked");
     document.getElementById("kartu").classList.remove("locked");
    } else {
     document.getElementById("onigiri").classList.add("locked");
     document.getElementById("podyshka").classList.add("locked");
     document.getElementById("kartu").classList.add("locked");
    }

    if (score >=15) {
     document.getElementById("pelmeni").classList.remove("locked");
     document.getElementById("lighko").classList.remove("locked");
     document.getElementById("skruna").classList.remove("locked");
    } else {
     document.getElementById("pelmeni").classList.add("locked");
     document.getElementById("lighko").classList.add("locked");
     document.getElementById("skruna").classList.add("locked");
    }

}

function minucvibe () {
    food-= 5
    sleep-= 5
    happy-= 5
    vuvidpokasnukiv()
    life()
    updateImage()
    
}

function startGame () {
schetchuck =  setInterval(minucvibe,6000)
food=50
sleep=50
happy=50
vuvidpokasnukiv()
document.getElementById("photo").classList.remove("locked");
document.getElementById("start-btn").classList.add("locked");
}

function vuvidpokasnukiv() {
   document.getElementById("food").innerText = "Їжа: " + food + "%";
   document.getElementById("sleep").innerText = "Сон: " + sleep + "%";
   document.getElementById("happy").innerText = "Розваги: " + happy + "%";
   
}

function clicker() {
    score++
    document.getElementById("audioclick").currentTime = 0
    document.getElementById("audioclick").play()
    document.getElementById("rez").innerText = "Кліки: " + score
    updateButtons();
}

function eate1() {
    document.getElementById("audioonigiri").currentTime = 0
    document.getElementById("audioonigiri").play()
    if (score >= 10 && food <= 100) {
        score -= 10;
        food += 5;
        document.getElementById("rez").innerText = "Кліки: " + score;
        document.getElementById("food").innerText = "Їжа: " + food + "%";
        updateButtons();
        updateImage()
    }
}

function eate2() {
    document.getElementById("audiopelmeni").currentTime = 0
    document.getElementById("audiopelmeni").play()
    if (score >= 15 && food <= 95) {
        score -= 15;
        food += 25;
        document.getElementById("rez").innerText = "Кліки: " + score;
        document.getElementById("food").innerText = "Їжа: " + food + "%";
        updateButtons();
        updateImage()
    }
    }


function sleep1() {
    document.getElementById("audiosleep1").currentTime = 0
    document.getElementById("audiosleep1").play()
    if (score >= 10 && sleep < 100) {
        score -= 10;
        sleep += 5;
        document.getElementById("rez").innerText = "Кліки: " + score;
        document.getElementById("sleep").innerText = "Сон: " + sleep + "%";
        updateButtons();
        updateImage()
    }
    }


function sleep2() {
    document.getElementById("audiosleep2").currentTime = 0
    document.getElementById("audiosleep2").play()
    if (score >= 15 && sleep <= 75) {
        score -= 15;
        sleep += 25;
        document.getElementById("rez").innerText = "Кліки: " + score;
        document.getElementById("sleep").innerText = "Сон: " + sleep + "%";
        updateButtons();
        updateImage()
    }
    }


function play1() {
    document.getElementById("audiokartu").currentTime = 0
    document.getElementById("audiokartu").play()
    if (score >= 10 && happy < 100) {
        score -= 10;
        happy += 5
        document.getElementById("rez").innerText = "Кліки: " + score;
        document.getElementById("happy").innerText = "Розваги: " + happy + "%";
        updateButtons();
        updateImage()
    }
    }


function play2() {
    document.getElementById("audioskruna").currentTime = 0
    document.getElementById("audioskruna").play()
    if (score >= 15 && happy <= 75) {
        score -= 15;
        happy += 25;
        document.getElementById("rez").innerText = "Кліки: " + score;
        document.getElementById("happy").innerText = "Розваги: " + happy + "%";
        updateButtons();
        updateImage()
    }
    }

function updateImage() {
    
    if (food <= 0 || sleep <= 0 || happy <= 0) {
        document.getElementById("photo").src = "images/смерть.png";
        document.getElementById("photo").classList.add("locked");
    }  
    else if (food >= 75 && sleep >= 75 && happy >= 75) {
        document.getElementById("photo").src = "images/довольна Паймон.png";
    } else if (sleep <= 25) {
        document.getElementById("photo").src = "images/сонна Паймон.png";
    } else if (happy <= 25) {
        document.getElementById("photo").src = "images/сумна паймон.png";
    } else if (food <= 35) {
        document.getElementById("photo").src = "images/голодна Паймон.png";
    } else if (food <= 1 || sleep <= 1 || happy <= 1) {
        document.getElementById("photo").src = "смерть.png";
    }

    else  {
        document.getElementById("photo").src = "images/БАЗА ПАЙМОН.png";
    }

}

function life() {

    if (food <= 1 || sleep <= 1 || happy <= 1 ) { 

    if (food <= 0) {
        document.getElementById("photo").classList.add("locked");
        document.getElementById("onigiri").classList.add("locked");
        document.getElementById("pelmeni").classList.add("locked");
        document.getElementById("podyshka").classList.add("locked");
        document.getElementById("lighko").classList.add("locked");
        document.getElementById("kartu").classList.add("locked");
        document.getElementById("skruna").classList.add("locked");
        document.getElementById("photo").src = "images/смерть.png";
        clearInterval(schetchuck)
        score = 0
        document.getElementById("score").innerHTML = "Кліки: 0"
        updateButtons()
        updateImage()
        document.getElementById("photo").classList.add("locked");
       } 
       else if  (sleep <= 0) {
        document.getElementById("photo").classList.add("locked");
        document.getElementById("onigiri").classList.add("locked");
        document.getElementById("pelmeni").classList.add("locked");
        document.getElementById("podyshka").classList.add("locked");
        document.getElementById("lighko").classList.add("locked");
        document.getElementById("kartu").classList.add("locked");
        document.getElementById("photo").src = "images/смерть.png";
        clearInterval(schetchuck)
        document.getElementById("score").innerHTML = "Кліки: 0"
        score = 0
        updateButtons()
        updateImage()
        
       }
       else if (happy <= 0) {
        document.getElementById("photo").classList.add("locked");
        document.getElementById("onigiri").classList.add("locked");
        document.getElementById("pelmeni").classList.add("locked");
        document.getElementById("podyshka").classList.add("locked");
        document.getElementById("lighko").classList.add("locked");
        document.getElementById("kartu").classList.add("locked");
        document.getElementById("skruna").classList.add("locked");
        document.getElementById("photo").src = "images/смерть.png";
        clearInterval(schetchuck)
        document.getElementById("score").innerHTML = "Кліки: 0"
        score = 0
        updateButtons()
        updateImage()
        

    }
}
}




