
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity];
FuzzerInjectionPoint(2);
const v2 = v0.toString().toLocaleUpperCase();
FuzzerInjectionPoint(3);
const v4 = new Float32Array(v0, v2, v2);
FuzzerInjectionPoint(4);
try { v4.with(v2); } catch (e) {}
FuzzerInjectionPoint(5);