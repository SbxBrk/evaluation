
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,2.2250738585072014e-308,-1000000000000.0];
FuzzerInjectionPoint(2);
const v3 = new Float64Array({ __proto__: v0 });
FuzzerInjectionPoint(3);
v3["toSorted"]();
FuzzerInjectionPoint(4);