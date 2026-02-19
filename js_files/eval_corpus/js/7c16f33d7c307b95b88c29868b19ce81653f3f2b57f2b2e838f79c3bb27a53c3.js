
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
const v3 = Array();
FuzzerInjectionPoint(3);
Object.defineProperty(v3, 255, { writable: true, configurable: true, value: v1 });
FuzzerInjectionPoint(4);
const v4 = { __proto__: v3 };
FuzzerInjectionPoint(5);
v4[128] = 268435441;
FuzzerInjectionPoint(6);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(7);
v6["toSorted"]();
FuzzerInjectionPoint(8);