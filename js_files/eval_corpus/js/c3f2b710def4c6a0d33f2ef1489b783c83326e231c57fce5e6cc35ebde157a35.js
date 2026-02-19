
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.fractionalSecondDigits = 3.0 / 3.0;
FuzzerInjectionPoint(2);
const t1 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
t1(constructor, Uint8Array).formatRange(-1049472769, 3.0);
FuzzerInjectionPoint(4);