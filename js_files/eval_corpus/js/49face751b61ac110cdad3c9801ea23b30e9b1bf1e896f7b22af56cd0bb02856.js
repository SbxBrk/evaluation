
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
v3[292] = 4.820618624145951e+307;
FuzzerInjectionPoint(4);
v3.length = 512;
FuzzerInjectionPoint(5);
const v4 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(6);
Reflect.preventExtensions(v3);
FuzzerInjectionPoint(7);
Reflect.apply(v4.includes, v3, v1);
FuzzerInjectionPoint(8);