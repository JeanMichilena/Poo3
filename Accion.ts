import { ReceptorAlerta } from "./IReceptorAlerta";
import {EmisorAlerta} from "./IEmisorAlerta";
export class Accion implements EmisorAlerta{
    private _precio:number;    
    private receptores:ReceptorAlerta[]=[];   
    constructor(public readonly nombre:string,precioInicial:number){
        this._precio=precioInicial;
    }
    public registrar(receptor:ReceptorAlerta):void{
        const existe=this.receptores.includes(receptor);
        if (existe) {
            return console.log('El inversionista ya está acoplado a la acción.');
        }

        console.log('Acción acoplada al inversionista.');
        this.receptores.push(receptor);
    }
    public darDeBaja(receptor:ReceptorAlerta):void{
        const receptorIndex = this.receptores.indexOf(receptor);
        if (receptorIndex === -1) {
            return console.log('Inversionista no encontrado.');
        }

        this.receptores.splice(receptorIndex, 1);
        console.log('Acción desacoplada del inversionista.');
    }
    public notificar():void{
        console.log('Notificando inversionistas...');
        for (const receptor of this.receptores) {
            receptor.actualizar(this);
        }
    }
    public get precio():number{
        return this._precio;
    }
    public set precio(cambiarPrecio:number){
        this.precio=cambiarPrecio;
        console.log(`El precio de ${this.nombre} a cambiado a: ${this._precio}`);
        this.notificar();
    }
    }
}