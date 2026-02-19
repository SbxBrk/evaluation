
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ("268435439").constructor;
FuzzerInjectionPoint(2);
const v2 = new t0("268435439");
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
v3.c = v2;
FuzzerInjectionPoint(5);
JSON.stringify(v3);
FuzzerInjectionPoint(6);