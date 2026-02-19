
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { __proto__: null };
FuzzerInjectionPoint(2);
v3.length = 1024;
FuzzerInjectionPoint(3);
Reflect.apply(([2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308]).includes, v3, BigInt64Array);
FuzzerInjectionPoint(4);