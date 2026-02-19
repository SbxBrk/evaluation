
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(-13, constructor, constructor).Intl;
FuzzerInjectionPoint(2);
const v4 = v3.DurationFormat;
FuzzerInjectionPoint(3);
Object.defineProperty(v4, "microseconds", { writable: true, configurable: true, enumerable: true, value: -13 });
FuzzerInjectionPoint(4);
const v5 = new v4();
FuzzerInjectionPoint(5);
v5.format(v4).toLowerCase(constructor, v3);
FuzzerInjectionPoint(6);