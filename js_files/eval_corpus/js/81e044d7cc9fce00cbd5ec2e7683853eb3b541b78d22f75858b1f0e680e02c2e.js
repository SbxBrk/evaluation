
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(255);
FuzzerInjectionPoint(2);
try { Uint8ClampedArray.from(v2); } catch (e) {}
FuzzerInjectionPoint(3);