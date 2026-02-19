
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(35537);
FuzzerInjectionPoint(2);
v3.fill(1073741825);
FuzzerInjectionPoint(3);
v3.shift();
FuzzerInjectionPoint(4);