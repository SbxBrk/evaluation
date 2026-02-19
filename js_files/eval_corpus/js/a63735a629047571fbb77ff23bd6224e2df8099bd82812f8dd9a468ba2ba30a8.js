
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(Uint16Array, constructor, constructor, Uint16Array, Uint16Array).Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new v3(v8);

function f10() {

    return Uint16Array;

}

Object.defineProperty(f10, Symbol.species, { writable: true, configurable: true, value: Uint16Array });

v9.constructor = f10;

v9.slice();