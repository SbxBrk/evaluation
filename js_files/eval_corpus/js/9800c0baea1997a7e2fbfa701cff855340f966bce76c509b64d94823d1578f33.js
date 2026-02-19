
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
try { v3.setUTCHours(Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray, 1024n); } catch (e) {}
FuzzerInjectionPoint(3);