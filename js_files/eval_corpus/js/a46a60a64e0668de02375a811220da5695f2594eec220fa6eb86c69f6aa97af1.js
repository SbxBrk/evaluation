
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v8 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v9 = new v3(v8);

function f10(a11) {

    return -157431084;

}

v9.toString = f10;

v9[0] = v9;