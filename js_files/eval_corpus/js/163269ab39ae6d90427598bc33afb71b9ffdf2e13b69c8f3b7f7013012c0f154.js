
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (-1.3553430192061268e+308)[-1.3553430192061268e+308];
FuzzerInjectionPoint(2);
try { JSON.parse(v1, v1); } catch (e) {}
FuzzerInjectionPoint(3);