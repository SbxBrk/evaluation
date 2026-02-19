
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v1 = v0.constructor;
FuzzerInjectionPoint(3);
const v2 = v1.seal(v1);
FuzzerInjectionPoint(4);
try { v2.setPrototypeOf(v2, v0); } catch (e) {}
FuzzerInjectionPoint(5);