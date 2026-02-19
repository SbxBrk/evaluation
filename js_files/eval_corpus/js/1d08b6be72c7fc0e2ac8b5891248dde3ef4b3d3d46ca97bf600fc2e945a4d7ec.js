
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,-516551.3212629602,-2.7544129617076045,939.5692224186082];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
const v4 = new Float64Array(1621);
FuzzerInjectionPoint(4);
v4.set(v1);
FuzzerInjectionPoint(5);
v4.sort();
FuzzerInjectionPoint(6);