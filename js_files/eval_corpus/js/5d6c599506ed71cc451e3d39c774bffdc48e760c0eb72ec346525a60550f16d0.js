
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v5);
FuzzerInjectionPoint(3);
v6.set([0.8881320247963816,0.0,2.220446049250313e-16,-2.2250738585072014e-308,7.964456159231388e+307]);
FuzzerInjectionPoint(4);