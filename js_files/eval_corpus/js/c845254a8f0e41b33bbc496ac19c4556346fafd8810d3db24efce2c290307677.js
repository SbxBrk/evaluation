
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new WeakSet();
FuzzerInjectionPoint(2);
Array.useGrouping = v3.delete();
FuzzerInjectionPoint(3);
const v6 = Array();
FuzzerInjectionPoint(4);
Object.defineProperty(v6, 33, { configurable: true, value: -5.0 });
FuzzerInjectionPoint(5);
({ __proto__: v6 }).toLocaleString(3.1227591596744357, Array);
FuzzerInjectionPoint(6);