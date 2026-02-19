
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(6, { maxByteLength: 512 });
FuzzerInjectionPoint(2);
const v7 = new Int32Array(v6);
FuzzerInjectionPoint(3);
v7.includes(4294967295);
FuzzerInjectionPoint(4);