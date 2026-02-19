
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 536870888;
FuzzerInjectionPoint(2);
const v2 = v1--;
FuzzerInjectionPoint(3);
const v3 = v1 >> v1;
FuzzerInjectionPoint(4);
const v7 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(5);
v7(v2, v7, v7).formatRange(7, v3);
FuzzerInjectionPoint(6);