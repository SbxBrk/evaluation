
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { d: -39898 };
FuzzerInjectionPoint(2);
const v2 = { ...v1 };
FuzzerInjectionPoint(3);
v2.d = v2;
FuzzerInjectionPoint(4);