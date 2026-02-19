
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2459, { maxByteLength: 2459 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v5);
FuzzerInjectionPoint(3);
v6.lastIndexOf();
FuzzerInjectionPoint(4);