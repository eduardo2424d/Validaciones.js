Proceso ClasificacionDeNotas
	
    Definir nota Como Entero
	
    nota <- Aleatorio(1,100)
	
    Escribir "La nota obtenida es: ", nota
	
    Si nota >= 90 Entonces
        Escribir "Clasificación: Excelente"
    Sino
        Si nota >= 80 Entonces
            Escribir "Clasificación: Muy Bueno"
        Sino
            Si nota >= 60 Entonces
                Escribir "Clasificación: Aprobado"
            Sino
                Si nota >= 30 Entonces
                    Escribir "Clasificación: Recuperación"
                Sino
                    Escribir "Clasificación: Anulado"
                FinSi
            FinSi
        FinSi
    FinSi
	
FinProceso