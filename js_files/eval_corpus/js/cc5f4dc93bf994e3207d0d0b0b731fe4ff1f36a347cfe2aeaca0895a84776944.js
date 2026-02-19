
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 9007199254740991n ** 2n;
FuzzerInjectionPoint(2);
v2-- % v2;
FuzzerInjectionPoint(3);