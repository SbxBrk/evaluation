
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(Symbol, constructor, Symbol, Symbol, constructor).Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new v3(v8);

const v14 = new SharedArrayBuffer(2841, { maxByteLength: 2841 });

const v16 = new Int32Array(v14);

function f17() {

    return v16;

}

f17[Symbol.species] = f17;

v9.constructor = f17;

v9.slice();