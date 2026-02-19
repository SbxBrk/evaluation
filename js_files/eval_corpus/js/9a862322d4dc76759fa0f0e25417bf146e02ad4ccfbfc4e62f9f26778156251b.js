
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [15545,null];
FuzzerInjectionPoint(2);
Reflect.apply(String.fromCodePoint, String, v4);
FuzzerInjectionPoint(3);