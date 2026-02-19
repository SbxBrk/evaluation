
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-3n];
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(1671, { maxByteLength: 1671 });
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
try { v8.set(v1); } catch (e) {}
FuzzerInjectionPoint(5);