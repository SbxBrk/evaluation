
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(-13, constructor, -13).Intl.DurationFormat;
FuzzerInjectionPoint(2);
Object.defineProperty(v4, "microseconds", { writable: true, configurable: true, enumerable: true, value: -13 });
FuzzerInjectionPoint(3);
const v5 = new v4();
FuzzerInjectionPoint(4);
v5.format(v4).toLocaleUpperCase().toLocaleUpperCase();
FuzzerInjectionPoint(5);