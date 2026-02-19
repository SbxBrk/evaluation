
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v5 = { maxByteLength: 268435441 };

for (let i8 = 0, i9 = 10; i9; i9--) {

}

const v16 = new ArrayBuffer(1024, v5);

const v17 = new v2(v16);

function f18() {

    return v17;

}

const v20 = new Float32Array(v16);

function f21() {

    return 268435441;

}

Object.defineProperty(f21, Symbol.species, { enumerable: true, value: f18 });

const v26 = new Float64Array(v16);

v26[102] = 9007199254740991;

Object.defineProperty(v20, "constructor", { enumerable: true, value: f21 });

v20.slice();