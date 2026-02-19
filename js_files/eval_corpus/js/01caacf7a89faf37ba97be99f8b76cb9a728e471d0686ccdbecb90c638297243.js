
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2,-9223372036854775807,2147483647];
FuzzerInjectionPoint(2);
const v1 = v0 + v0;
FuzzerInjectionPoint(3);
try { (1316).toLocaleString(v1); } catch (e) {}
FuzzerInjectionPoint(4);