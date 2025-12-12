INSTRUCCIONES DE EJECUCIÓN

OBJETIVO:
Prueba de carga del servicio de login (https://fakestoreapi.com/auth/login)
utilizando datos parametrizados desde un archivo CSV.

REQUISITOS DE SOFTWARE:
1. k6 v1.3.0
   para instalarlo abrimos la power shell y escribimos el comando:
    choco install k6
2. Node.js v18 o superior
   - Necesario para ejecutar el script de k6.

ARCHIVOS INCLUIDOS:
1. readme.txt
2. test_login.js: El script donde está el desarrollo del ejercicio.
3. usuarios.csv: Archivo con los datos de entrada (user, passwd).
4. conclusiones.txt: Resumen de hallazgos y conclusiones.

PASOS PARA LA EJECUCIÓN:

1. Crear y guardar el archivo usuarios.csv con los datos proporcionados en el word.
2. Crear y guardar el archivo test_login.js con el código de la resolución del ejercicio.
3. Abrir la terminal en el IDE VS COde.
4. Ejecutar la prueba de carga con el siguiente comando:

   k6 run test_login.js

5. Al finalizar la prueba, la terminal mostrará el resumen de resultados.
6. Los resultados y registros de los hallazgos los encuentra en el archivo conclusiones.txt