function randomColors(){
    let colors = ["green", "blue", "red"]
    let indexColor = Math.floor(Math.random()*(2-0 + 1))
    return colors[indexColor]
}

function colorsH5(){
   const etiquetasH5 = document.getElementsByTagName("h5")

   for(let h5 of etiquetasH5){
        h5.style.color = randomColors()
   }
}

