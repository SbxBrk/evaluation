
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = /a\sc?/mgiy;
FuzzerInjectionPoint(2);
v0 = /foo(?<!bar)bazoB/muiy;
FuzzerInjectionPoint(3);
gc({});
FuzzerInjectionPoint(4);