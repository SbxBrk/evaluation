
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4096, { maxByteLength: 590303428 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
new Int16Array(v6);
FuzzerInjectionPoint(4);