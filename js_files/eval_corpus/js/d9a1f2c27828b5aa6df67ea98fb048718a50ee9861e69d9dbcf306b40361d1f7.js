
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
v6.lastIndexOf(v6[20]);
FuzzerInjectionPoint(4);