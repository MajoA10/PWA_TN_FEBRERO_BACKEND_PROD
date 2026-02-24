📦 Backend — Remodelación JD

📝 Descripción del proyecto

El desarrollo del backend de Remodelación JD forma parte de mi Trabajo Práctico Final de la diplomatura. La idea original del proyecto surgió de algo muy simple y real: al comienzo de la cursada, mi cuñado —arquitecto— me pidió una página web básica para su estudio, con información general y algunos productos o trabajos.

A medida que fueron avanzando las clases y fui incorporando nuevos conocimientos, empecé a entusiasmarme cada vez más con el desarrollo web. Lo que al principio iba a ser una página sencilla, se transformó en una aplicación mucho más completa, donde decidí aplicar todo lo aprendido y también investigar por mi cuenta para sumar funcionalidades adicionales.

El backend fue pensado como una API REST robusta y escalable, capaz de manejar usuarios con distintos roles, autenticación segura, productos, pedidos, cupones de descuento, beneficios por primera compra, workspaces colaborativos con canales de comunicación y un sistema de contacto por email. La idea fue construir un backend que no solo funcione para el trabajo práctico, sino que pueda sostener una aplicación real.

🛠️ Tecnologías y librerías utilizadas

El backend está desarrollado con Node.js y Express, utilizando una arquitectura modular que separa claramente responsabilidades. Las principales librerías utilizadas fueron:

express: para la creación del servidor y la definición de rutas.

mongoose: para la conexión con MongoDB y el modelado de datos.

jsonwebtoken (JWT): para la autenticación y protección de rutas.

bcrypt: para el hasheo seguro de contraseñas.

dotenv: para la gestión de variables de entorno.

nodemailer: para el envío de correos electrónicos (contacto, verificación y recuperación de contraseña).

cors: para permitir la comunicación entre frontend y backend.

colors: para mejorar la lectura de logs durante el desarrollo.

⚠️ Dificultades encontradas

Uno de los mayores desafíos durante el desarrollo del backend fue organizar correctamente la lógica de autenticación, roles y permisos. Entender cuándo validar el acceso mediante middlewares y cuándo hacerlo desde los controladores requirió varias pruebas y refactorizaciones.

También fue complejo mantener la coherencia entre modelos, repositorios y controladores, ya que pequeños errores de estructura o nombres podían generar fallos difíciles de detectar. Esto me llevó a revisar y ordenar el proyecto varias veces, hasta lograr una estructura clara y consistente.

Otro punto desafiante fue el manejo de JWT, la expiración de tokens y la validación de usuarios según su estado (verificado, activo, aprobado), especialmente en el caso de las administradors.

🌱 Aprendizajes

Este proyecto representó un gran aprendizaje a nivel técnico y personal. Me permitió entender la importancia de una arquitectura ordenada, la separación de responsabilidades y el uso correcto de middlewares para mantener un código limpio y mantenible.

Aprendí a trabajar con MongoDB y Mongoose, a implementar seguridad básica en aplicaciones web, y a pensar el backend no solo como algo que “funciona”, sino como una base sólida para una aplicación real.

Además, este trabajo marcó un antes y un después en mi forma de encarar el desarrollo: pasé de pensar en una página simple a diseñar un sistema completo, lo que me motivó a seguir profundizando y aprendiendo más allá de los contenidos vistos en clase.