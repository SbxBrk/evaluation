
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(255);
FuzzerInjectionPoint(2);
const v5 = Array(122);
FuzzerInjectionPoint(3);
const v6 = { __proto__: v5, ...v2 };
FuzzerInjectionPoint(4);
const v7 = v6.toLocaleString(Uint8ClampedArray, Array, Array, v6);
FuzzerInjectionPoint(5);
const v8 = {};
FuzzerInjectionPoint(6);
v8.source = v7;
FuzzerInjectionPoint(7);
JSON.stringify([v8]);
FuzzerInjectionPoint(8);