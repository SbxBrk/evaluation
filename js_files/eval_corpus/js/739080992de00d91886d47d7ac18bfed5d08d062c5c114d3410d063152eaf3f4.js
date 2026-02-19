
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
Object.defineProperty(WeakSet, "seconds", { writable: true, enumerable: true, value: 9007199254740990 });
FuzzerInjectionPoint(3);
const t2 = v2.Intl.DurationFormat;
FuzzerInjectionPoint(4);
const v6 = new t2();
FuzzerInjectionPoint(5);
v6.format(WeakSet);
FuzzerInjectionPoint(6);