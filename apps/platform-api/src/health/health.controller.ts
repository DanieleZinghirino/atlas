// Importa dal pacchetto @nestjs/common due decoratori: Controller e Get.
import { Controller, Get } from '@nestjs/common';

// Decoratore di classe: dichiara che la classe qui sotto è un controller
// e che tutti i suoi percorsi iniziano con "health".
@Controller('health')
// "export" rende la classe visibile agli altri file; "class" crea la classe.
export class HealthController {
  // Decoratore di metodo: questo metodo risponde alle richieste HTTP GET.
  // Senza argomento significa "sul percorso del controller", quindi /health.
  @Get()
  // check è il nome del metodo. Dopo "()" i due punti introducono il tipo del
  // risultato: un oggetto con una proprietà "status" che può valere solo "ok".
  check(): { status: 'ok' } {
    // Restituisce l'oggetto. NestJS lo trasforma in JSON e risponde 200 OK.
    return { status: 'ok' };
  }
}