
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [536870912,4] >> 45324;
FuzzerInjectionPoint(2);
Math.log1p(45324);
FuzzerInjectionPoint(3);
Math.log2(v3);
FuzzerInjectionPoint(4);