import random

nota = random.randint(1, 100)

print("Nota obtenida:", nota)

# Clasificación
if nota >= 90:
    print("Clasificación: Excelente")
elif nota >= 60:
    print("Clasificación: Recuperación")
elif nota >= 30:
    print("Clasificación: Anulado")
else:
    print("Clasificación: Anulado")

