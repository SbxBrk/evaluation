
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 127n * -9223372036854775807n;
FuzzerInjectionPoint(2);
let v3 = v2.toString();
FuzzerInjectionPoint(3);
++v3;
FuzzerInjectionPoint(4);
v2 == v3;
FuzzerInjectionPoint(5);