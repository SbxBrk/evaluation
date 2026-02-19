
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v5 = new t0(ArrayBuffer);

const v10 = new SharedArrayBuffer(2841, { maxByteLength: 2841 });

const v12 = new Int32Array(v10);

function f13() {

    return v12;

}

f13[Symbol.species] = f13;

v5.constructor = f13;

v5.slice();