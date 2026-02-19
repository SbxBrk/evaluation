
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.construct(this.Intl.Locale, ["object"], BigInt64Array);
FuzzerInjectionPoint(2);