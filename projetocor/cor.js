function aplicar() {
    const cor = document.querySelector(`#color`).value

    document.body.style.background = cor

    if(cor.value === `white` || cor.value === `#ffffff`) {

        document.body.style.color = `black`

    } else {
        document.body.style.color = `white`
    }

} 
