
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const v3 = v2.DateTimeFormat;
FuzzerInjectionPoint(3);
const v4 = v3(v3, constructor, v2);
FuzzerInjectionPoint(4);
v4.format();
FuzzerInjectionPoint(5);
v4.format();
FuzzerInjectionPoint(6);