
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
Object.defineProperty(WeakSet, "seconds", { value: 4096 });
FuzzerInjectionPoint(3);
const v5 = v2.Intl.DurationFormat;
FuzzerInjectionPoint(4);
const v6 = new v5(v5);
FuzzerInjectionPoint(5);
v6.format(WeakSet);
FuzzerInjectionPoint(6);