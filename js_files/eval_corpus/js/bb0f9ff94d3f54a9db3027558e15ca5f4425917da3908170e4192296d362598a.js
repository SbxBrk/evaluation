
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v7 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v8 = new v2(v7);

function f9() {

    return -1000.0;

}

v8.toString = f9;

v8[3] = v8;

v8.slice();