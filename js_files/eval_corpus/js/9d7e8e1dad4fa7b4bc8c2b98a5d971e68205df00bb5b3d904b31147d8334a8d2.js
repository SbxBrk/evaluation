
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(982, { maxByteLength: 982 });
FuzzerInjectionPoint(2);
const v7 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
v7.includes(0);
FuzzerInjectionPoint(4);