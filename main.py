def calcular_llenya(producte, quantitat):
    if producte == 1:
        return quantitat * 6
    elif producte == 2:
        return quantitat * 2 / 1.5
    elif producte == 3:
        return quantitat * 5
    elif producte == 4:
        return quantitat * 3 / 12
    else:
        return quantitat * 12

def es_valid(producte, quantitat):
    if quantitat <= 0:
        return False
    if producte != 2 and quantitat != Math.floor(quantitat):
        return False
    return True

scene.set_background_color(7)
game.splash("El conversor rural", "Prem A")
opcio = 0
while opcio != 6:
    game.show_long_text("1 Gallina\n2 Patata (kg)\n3 Cabra\n4 Ous\n5 Cavall\n6 Sortir", DialogLayout.FULL)
    opcio = game.ask_for_number("Producte (1-6)", 1)
    if opcio >= 1 and opcio <= 5:
        quantitat = game.ask_for_number("Quantitat?", 3)
        if es_valid(opcio, quantitat):
            llenya = Math.round(calcular_llenya(opcio, quantitat) * 100) / 100
            game.splash("Necessites", str(llenya) + " kg de llenya")
        else:
            game.splash("Error", "Quantitat no valida")
    elif opcio != 6:
        game.splash("Error", "Opcio no valida")
game.splash("Fins aviat!")