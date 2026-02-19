
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();

v2[2] = 0.8714594965999874;

const v5 = constructor().Float16Array;

const v10 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v11 = new v5(v10);

v11.set(v2);