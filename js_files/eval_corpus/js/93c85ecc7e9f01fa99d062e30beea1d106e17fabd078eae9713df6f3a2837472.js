
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(268435440);
FuzzerInjectionPoint(2);
const v3 = v2.setUTCFullYear;
FuzzerInjectionPoint(3);
try { v3.apply(268435440); } catch (e) {}
FuzzerInjectionPoint(4);