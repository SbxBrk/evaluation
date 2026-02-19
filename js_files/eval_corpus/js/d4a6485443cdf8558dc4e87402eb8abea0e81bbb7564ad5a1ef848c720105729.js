
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.220446049250313e-16,-2.2250738585072014e-308,-1.1542691526842652e+308];
FuzzerInjectionPoint(2);
const v1 = [14,5,536870889,-1039630983,-9223372036854775807,5,2147483649];
FuzzerInjectionPoint(3);
const v3 = { __proto__: v1, ...v0 };
FuzzerInjectionPoint(4);
v3.shift(Int8Array, Int8Array, Int8Array);
FuzzerInjectionPoint(5);
v3.unshift(Int8Array);
FuzzerInjectionPoint(6);
const v8 = new Float64Array(1621);
FuzzerInjectionPoint(7);
v8.set(v3);
FuzzerInjectionPoint(8);
v8.sort();
FuzzerInjectionPoint(9);