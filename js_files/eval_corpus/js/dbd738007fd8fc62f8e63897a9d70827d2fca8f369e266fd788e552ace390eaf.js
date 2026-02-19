
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(10190, constructor, 10190).Intl.DurationFormat;
FuzzerInjectionPoint(2);
Object.defineProperty(v4, "microseconds", { configurable: true, enumerable: true, value: 10190 });
FuzzerInjectionPoint(3);
const v5 = new v4();
FuzzerInjectionPoint(4);
v5.format(v4);
FuzzerInjectionPoint(5);