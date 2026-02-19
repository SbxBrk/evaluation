
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(211, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(3);
v7.includes(Int32Array);
FuzzerInjectionPoint(4);