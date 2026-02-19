
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [42485,-9007199254740990];
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(1671, { maxByteLength: 1671 });
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);