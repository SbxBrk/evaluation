
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 11;

}

const v4 = new Float64Array(4);

Object.defineProperty(v4, Symbol.toPrimitive, { value: f1 });

v4[3] = v4;

const v9 = constructor(v4, Float64Array, Float64Array, Symbol).Float16Array;

const v14 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v15 = new v9(v14);

v15.set(v4);