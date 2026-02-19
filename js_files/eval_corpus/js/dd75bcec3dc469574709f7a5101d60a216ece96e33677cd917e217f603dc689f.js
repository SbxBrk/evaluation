
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = true.constructor;
FuzzerInjectionPoint(2);
const v3 = new t0("toTimeString");
FuzzerInjectionPoint(3);
JSON.stringify(v3);
FuzzerInjectionPoint(4);