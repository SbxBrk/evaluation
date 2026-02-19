
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(153, { maxByteLength: 153 });

const v7 = new Uint8Array(v6);

Int16Array[0] = 2797;

const t3 = constructor().Float16Array;

const v12 = new t3(Int16Array);

v7.set(v12);