
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int16Array(8);
FuzzerInjectionPoint(2);
v4["includes"](32, 1481);
FuzzerInjectionPoint(3);