
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(257, { maxByteLength: 795 });
FuzzerInjectionPoint(2);
const v6 = new Int8Array(v5);
FuzzerInjectionPoint(3);
const v8 = new Float64Array(v5);
FuzzerInjectionPoint(4);
v6.set(v8);
FuzzerInjectionPoint(5);