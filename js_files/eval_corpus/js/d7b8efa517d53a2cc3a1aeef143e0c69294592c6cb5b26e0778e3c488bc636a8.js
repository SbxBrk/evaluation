
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2[378] = 512;
FuzzerInjectionPoint(4);
v2.length = 512;
FuzzerInjectionPoint(5);
const v3 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(6);
Reflect.preventExtensions(v2);
FuzzerInjectionPoint(7);
Reflect.apply(v3.includes, v2, v0);
FuzzerInjectionPoint(8);