
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9007199254740990,-54430,-65537,5,1785089267];
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
v2.unshift(Int8Array);
FuzzerInjectionPoint(4);
const v6 = new Float64Array(1621);
FuzzerInjectionPoint(5);
v6.set(v2);
FuzzerInjectionPoint(6);
v6.sort();
FuzzerInjectionPoint(7);