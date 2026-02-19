
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(8);

const v5 = constructor().Float16Array;

const v10 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v11 = new v5(v10);

function f12(a13) {

    return v2;

}

f12[Symbol.species] = f12;

v11.constructor = f12;

v11.slice();