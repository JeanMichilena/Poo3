import { ReceptorAlerta } from "./IReceptorAlerta";
export interface EmisorAlerta{
    registrar(receptor:ReceptorAlerta):void
    darDeBaja(receptor:ReceptorAlerta):void
    notificar():void
}