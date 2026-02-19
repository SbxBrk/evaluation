
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.209246721036764];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
JSON.stringify(v0);
FuzzerInjectionPoint(4);