
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(191);
FuzzerInjectionPoint(2);
constructor.fractionalDigits = v2[165];
FuzzerInjectionPoint(3);
const v7 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(4);
const v8 = new v7(v7, constructor);
FuzzerInjectionPoint(5);
v8.resolvedOptions();
FuzzerInjectionPoint(6);