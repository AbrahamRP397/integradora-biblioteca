# Sistema de biblioteca

Proyecto integrador individual con tres componentes: API principal en Spring Boot y MySQL, servicio auxiliar de multas en Express y bot de Telegram en Java.

## Repositorio y servicios desplegados

- Repositorio: [https://github.com/AbrahamRP397/integradora-biblioteca](https://github.com/AbrahamRP397/integradora-biblioteca)

- API principal: [https://marvelous-clarity-production-f02adf38.up.railway.app](https://marvelous-clarity-production-f02adf38.up.railway.app)

- Servicio auxiliar: [https://biblioteca-integrada-production.up.railway.app](https://biblioteca-integrada-production.up.railway.app)

- Bot: [@noxius9077_bot](https://t.me/noxius9077_bot)

La API y el auxiliar ya están desplegados. Para usar el bot contra esos servicios no hace falta instalar MySQL ni configurar variables de Railway en la computadora donde se ejecuta el bot.

## Descripción

La API principal administra autores y libros relacionados y guarda los datos en MySQL. El servicio auxiliar Express calcula las multas por atraso. La API principal consulta al auxiliar por HTTP e incluye `multaPorDia` en la respuesta de cada libro.

El bot Java se comunica únicamente con la API principal. Sus comandos son `/listar`, `/buscar ID`, `/autores` y `/agregar título | SECCION | autorId`.

## Tarifas del auxiliar

| Sección | Multa por día |
| --- | --- |
| GENERAL | $0.50 |
| INFANTIL | $0.25 |
| REFERENCIA | $1.00 |

Ejemplo: cuatro días de atraso en `GENERAL` generan una multa total de `$2.00`.

## Credenciales de prueba para Basic Auth

```
Usuario: bibliotecario
Contraseña: G_-Us7L8DarDNRNg342z0VrEu0extUII
```

## URLs de prueba

- Listar libros: `GET https://marvelous-clarity-production-f02adf38.up.railway.app/api/libros`

- Consultar autores con sus libros: `GET https://marvelous-clarity-production-f02adf38.up.railway.app/api/autores`

- Consultar libros de un autor: `GET https://marvelous-clarity-production-f02adf38.up.railway.app/api/autores/1/libros`

- Calcular multa: `GET https://biblioteca-integrada-production.up.railway.app/api/multas/calcular?seccion=GENERAL&diasAtraso=4`

Los GET de la API principal son públicos. Para `POST /api/libros`, selecciona Basic Auth en Postman y usa las credenciales de prueba de arriba. Sin credenciales o con datos incorrectos, la API debe responder `401`; con credenciales válidas, debe responder `201`.

Ejemplo de cuerpo para crear un libro:

```json
{
  "titulo": "Libro de prueba",
  "isbn": "EJEMPLO-001",
  "seccion": "GENERAL",
  "autorId": 1
}
```

## Configurar y ejecutar el bot

1. Crea un bot en Telegram con BotFather y copia el token que te entrega.

1. En `bot-telegram/src/main/java/bot/ConexionBot.java`, configura `getBotUsername()` con el username del bot, sin `@`:

```java
@Override
public String getBotUsername() {
    return "noxius9077_bot";
}
```

1. Crea `bot-telegram/token.txt` y pega el token en una sola línea.

1. Crea `bot-telegram/credenciales.txt` con el usuario y la contraseña Basic Auth de prueba de arriba, en una sola línea y separados por dos puntos.

1. Abre `bot-telegram/pom.xml` como proyecto Maven en el IDE, espera a que se descarguen las dependencias y ejecuta `bot.Main`.

El bot usa la URL pública de la API principal configurada en `ClienteApi.URL_BASE`. No hace falta ejecutar Railway, MySQL ni Express localmente para iniciar el bot.
