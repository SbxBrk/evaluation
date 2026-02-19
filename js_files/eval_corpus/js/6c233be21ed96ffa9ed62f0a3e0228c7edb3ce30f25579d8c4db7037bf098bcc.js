
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.length = 512;
FuzzerInjectionPoint(3);
const v2 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(4);
Reflect.preventExtensions(v1);
FuzzerInjectionPoint(5);
const v5 = [];
FuzzerInjectionPoint(6);
Reflect.apply(v2.includes, v1, v5);
FuzzerInjectionPoint(7);