
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Uint8ClampedArray(40340);
FuzzerInjectionPoint(3);
const v4 = v0.join();
FuzzerInjectionPoint(4);
try { v4.search(v3); } catch (e) {}
FuzzerInjectionPoint(5);