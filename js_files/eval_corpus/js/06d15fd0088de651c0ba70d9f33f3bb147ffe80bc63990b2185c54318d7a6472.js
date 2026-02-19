
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /xyz{1,}/mus;
FuzzerInjectionPoint(2);
const v4 = ({ __proto__: v2 }).constructor;
FuzzerInjectionPoint(3);
try { v4(JSON, "vu"); } catch (e) {}
FuzzerInjectionPoint(4);