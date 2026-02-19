
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 4 >>> 4;

const v4 = constructor();

function f5(a6) {

    return v1;

}

const v7 = v4.Float16Array;

const v12 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v13 = new v7(v12);

function f14() {

    return v13;

}

const v15 = new v7(Float32Array);

v15[Symbol.toPrimitive] = f5;

v15[1] = v15;

function f18() {

    return Symbol;

}

Object.defineProperty(f18, Symbol.species, { enumerable: true, value: f14 });

Object.defineProperty(v15, "constructor", { enumerable: true, value: f18 });

v15.slice(v4);