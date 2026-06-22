import {Accion} from "./Accion";
import {EmisorAlerta} from "./IEmisorAlerta";
import { ReceptorAlerta } from "./IReceptorAlerta";
export class Inversionista implements ReceptorAlerta{
        public actualizar(emisor:EmisorAlerta):void{     
        console.log('El inversionista fue notificado.');        
    }
}