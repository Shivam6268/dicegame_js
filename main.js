let button = document.querySelector('button')
let h1 = document.querySelector('h1')
let h2 = document.querySelector('h2')
let diceOne = document.querySelector('#diceOne')
let diceTwo = document.querySelector('#diceTwo')
let ul = document.querySelector("ul")
let winNum = document.querySelector("#winCount")
let loseNum = document.querySelector("#loseCount")
let tryNum = document.querySelector("#tryCount")
let totalNum = document.querySelector("#totalCount")

let container = document.querySelector('#container')



let sum = 0;
let winCount = 0;
let loserCount = 0;
let tryCount = 0;




let icons = ['fa-solid fa-dice-one', 'fa-solid fa-dice-one', 'fa-solid fa-dice-two', 'fa-solid fa-dice-three', 'fa-solid fa-dice-four', 'fa-solid fa-dice-five', 'fa-solid fa-dice-six']



const animateDices = () => {
    diceOne.style.transform = "rotate(300deg)"
    diceTwo.style.transform = "rotate(300deg)"

    setTimeout(() => {
        diceOne.style.transform = "rotate(0deg)"
        diceTwo.style.transform = "rotate(0deg)"
    }, 200)

}


const rollDice = () => {
    let randomNumber = (Math.random() * 5 + 1).toFixed(0)
    return parseInt(randomNumber)

}


const finalResult = () => {


    if (winCount > tryCount && winCount > loserCount) {
        container.style.backgroundColor = "green"
    }
    else if (loserCount > tryCount && loserCount > winCount) {
        container.style.backgroundColor = "red"
    }
    else {
        container.style.backgroundColor = "yellow"
    }

    sum = 0
    winCount = 0
    loserCount = 0
    tryCount = 0

    winNum.innerText = "0"
    loseNum.innerText = "0"
    tryNum.innerText = "0"
    totalNum.innerText = "0"


}




const playGame = () => {
    h2.innerText = ""
    animateDices()

    let diceOneResult = rollDice()
    let diceTwoResult = rollDice()
    let result = diceOneResult + diceTwoResult

    diceOne.className = icons[diceOneResult]
    diceTwo.className = icons[diceTwoResult]


    if (sum === 10) {
        finalResult()

        // sum = 0
        // winCount = 0
        // loserCount = 0
        // tryCount = 0

        setTimeout(() => {  
            container.style.backgroundColor = "#222831"
            document.querySelector("ul").replaceChildren()
         }, 2000)

    }
    else {
        if (result === 2 || result === 7 || result === 11) {
            container.style.backgroundColor = "#222831"
            h1.innerText = "Result : " + result
            button.innerText = "Play Again"
            h2.style.color = "green"
            h2.innerText = "🥇 You are Winner!!!"
            sum++;
            winCount++

            totalNum.innerText = sum;
            winNum.innerText = winCount;
            winNum.style.color = "green"
            let li = document.createElement("li");
            li.style.backgroundColor = "green"
            let p = document.createElement("p")

            p.innerText = `Chance ${sum} :  Win`

            li.className = "list"

            li.appendChild(p);
            ul.appendChild(li)



        } else if (result === 5 || result === 10 || result === 12) {
            container.style.backgroundColor = "#222831"
            h1.innerText = "Result : " + result
            h2.style.color = "red"
            h2.innerText = "🥲 You are Loser!!!"
            button.innerText = "Play Again"
            sum++;
            loserCount++

            totalNum.innerText = sum
            loseNum.innerText = loserCount;
            loseNum.style.color = "red"
            let li = document.createElement("li");
            li.style.backgroundColor = "red"
            let p = document.createElement("p")

            p.innerText = `Chance ${sum} :  Loser`

            li.className = "list"

            li.appendChild(p);
            ul.appendChild(li)

        } else {
            container.style.backgroundColor = "#222831"
            h1.innerText = "Result : " + result
            button.innerText = "🙏 One More Chance"
            sum++;
            tryCount++

            tryNum.innerText = tryCount;
            tryNum.style.color = "yellow"
            totalNum.innerText = sum
            let li = document.createElement("li");
            li.style.backgroundColor = "yellow"
            let p = document.createElement("p")
            p.style.color = "black"
            p.innerText = `Chance ${sum} :  try again`
            li.className = "list"

            li.appendChild(p);
            ul.appendChild(li)
        }

    }






}


button.addEventListener("click", playGame)