function es_valid (producte: number, quantitat: number) {
    if (quantitat <= 0) {
        return false
    }
    if (producte != 2 && quantitat != Math.floor(quantitat)) {
        return false
    }
    return true
}
function calcular_llenya (producte: number, quantitat: number) {
    if (producte == 1) {
        return quantitat * 6
    } else if (producte == 2) {
        return quantitat * 2 / 1.5
    } else if (producte == 3) {
        return quantitat * 5
    } else if (producte == 4) {
        return quantitat * 3 / 12
    } else {
        return quantitat * 12
    }
}
let opcio = 0
let quantitat: number;
let llenya: number;
scene.setBackgroundColor(7)
game.splash("El conversor rural", "Prem A")
while (opcio != 6) {
    game.showLongText(`1 Gallina
2 Patata (kg)
3 Cabra
4 Ous
5 Cavall
6 Sortir`, DialogLayout.Full)
    opcio = game.askForNumber("Producte (1-6)", 1)
    if (opcio >= 1 && opcio <= 5) {
        quantitat = game.askForNumber("Quantitat?", 3)
        if (es_valid(opcio, quantitat)) {
            llenya = Math.round(calcular_llenya(opcio, quantitat) * 100) / 100
            game.splash("Necessites", "" + llenya + " kg de llenya")
        } else {
            game.splash("Error", "Quantitat no valida")
        }
    } else if (opcio != 6) {
        game.splash("Error", "Opcio no valida")
    }
}
game.splash("Fins aviat!")
