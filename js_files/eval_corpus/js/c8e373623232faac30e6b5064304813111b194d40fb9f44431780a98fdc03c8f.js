
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v6 = new ArrayBuffer(1024);

const v7 = new v3(v6);

const v8 = new Uint16Array(v6);

v8.set(v7);