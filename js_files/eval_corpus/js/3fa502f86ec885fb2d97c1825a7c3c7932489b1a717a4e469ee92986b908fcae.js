
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v2 = [v1];
FuzzerInjectionPoint(3);
Uint8Array.fractionalSecondDigits = Int16Array.length;
FuzzerInjectionPoint(4);
const t3 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(5);
t3(constructor, Uint8Array).formatRangeToParts(v2, v1);
FuzzerInjectionPoint(6);