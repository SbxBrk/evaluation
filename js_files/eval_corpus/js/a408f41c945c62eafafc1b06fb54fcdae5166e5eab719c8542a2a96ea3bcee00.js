
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-4096,4,-15,-268435456];
FuzzerInjectionPoint(2);
v2.pop();
FuzzerInjectionPoint(3);
v2[4] = 60760;
FuzzerInjectionPoint(4);
v2.unshift(863992523);
FuzzerInjectionPoint(5);