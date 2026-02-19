
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v1 = [2.2250738585072014e-308,-516551.3212629602,-2.7544129617076045,939.5692224186082];
FuzzerInjectionPoint(3);
const v2 = { __proto__: v1, ...v0 };
FuzzerInjectionPoint(4);
v2.reverse(v0, v0, v2, v0);
FuzzerInjectionPoint(5);
const v6 = new Float64Array(1621);
FuzzerInjectionPoint(6);
v6.set(v2);
FuzzerInjectionPoint(7);
v6.sort();
FuzzerInjectionPoint(8);