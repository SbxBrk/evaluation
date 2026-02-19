
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Date.constructor;
FuzzerInjectionPoint(2);
try { v2("9e"); } catch (e) {}
FuzzerInjectionPoint(3);
const v6 = new Int32Array(3);
FuzzerInjectionPoint(4);
Date.parse(v6);
FuzzerInjectionPoint(5);