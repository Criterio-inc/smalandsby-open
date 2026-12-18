// Korta skrivsätt för fallens påståenden: samma(person('ek'), plats('kvarnen'))
import type { Pastaende, Ref } from '../game/typer.ts';

export const person = (id: string): Ref => ({ person: id });
export const plats = (post: string): Ref => ({ kat: 'plats', post });
export const foremal = (post: string): Ref => ({ kat: 'foremal', post });
export const tid = (post: string): Ref => ({ kat: 'tid', post });
export const samma = (a: Ref, b: Ref): Pastaende => ({ typ: 'samma', a, b });
export const inte = (a: Ref, b: Ref): Pastaende => ({ typ: 'inte', a, b });
