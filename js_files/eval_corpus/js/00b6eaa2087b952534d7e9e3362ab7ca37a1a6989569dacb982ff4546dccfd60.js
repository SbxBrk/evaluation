
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v6 = /ii?/mu.exec(v2);

const v9 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v10 = new v2(v9);

v10.set(v6);