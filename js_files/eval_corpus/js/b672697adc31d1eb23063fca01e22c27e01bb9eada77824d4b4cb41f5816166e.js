
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,-516551.3212629602,-2.7544129617076045,939.5692224186082];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
v1.reverse();
FuzzerInjectionPoint(4);
const v5 = new Float64Array(1621);
FuzzerInjectionPoint(5);
v5.set(v1);
FuzzerInjectionPoint(6);
v5.sort();
FuzzerInjectionPoint(7);