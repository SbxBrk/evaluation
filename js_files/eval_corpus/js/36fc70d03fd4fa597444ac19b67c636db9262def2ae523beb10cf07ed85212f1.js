
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

function f9(a10) {

    return 1.7976931348623157e+308;

}

const v12 = new v3(v8);

v12.toString = f9;

v12[316] = v12;

function f13() {

    return v12;

}

f13[Symbol.species] = Float32Array;

v12.constructor = f13;

v12.slice();