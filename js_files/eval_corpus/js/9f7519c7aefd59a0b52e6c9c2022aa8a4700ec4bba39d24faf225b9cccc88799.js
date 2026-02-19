
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = Array();
FuzzerInjectionPoint(3);
Object.defineProperty(v2, 255, { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(4);
const v5 = new Float64Array({ __proto__: v2 });
FuzzerInjectionPoint(5);
v5["toSorted"]();
FuzzerInjectionPoint(6);