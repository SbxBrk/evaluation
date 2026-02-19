
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor);

const v3 = v2.Float16Array;

const v6 = { maxByteLength: 268435441 };

const v8 = new ArrayBuffer(1024, v6);

const v9 = new v3(v8);

function f10() {

    return v9;

}

const v11 = new Uint16Array(v8);

function f12() {

    return v6;

}

Object.defineProperty(f12, Symbol.species, { enumerable: true, value: f10 });

Object.defineProperty(v11, "constructor", { enumerable: true, value: f12 });

v11.slice(v2);