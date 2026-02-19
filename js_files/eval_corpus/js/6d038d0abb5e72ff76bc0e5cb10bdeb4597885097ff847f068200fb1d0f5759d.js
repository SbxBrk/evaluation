
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date();
FuzzerInjectionPoint(2);
const v4 = v2.toJSON.bind(-1n);
FuzzerInjectionPoint(3);
try { v4(v4, v4, v4, v4, v2); } catch (e) {}
FuzzerInjectionPoint(4);