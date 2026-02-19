
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 12 };
FuzzerInjectionPoint(2);
const v3 = new ArrayBuffer(v2, v2);
FuzzerInjectionPoint(3);
const v5 = new Int16Array(v3);
FuzzerInjectionPoint(4);
v5.reverse();
FuzzerInjectionPoint(5);