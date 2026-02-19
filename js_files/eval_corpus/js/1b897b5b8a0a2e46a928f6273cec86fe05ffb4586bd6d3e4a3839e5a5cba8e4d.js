
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-26408];
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);