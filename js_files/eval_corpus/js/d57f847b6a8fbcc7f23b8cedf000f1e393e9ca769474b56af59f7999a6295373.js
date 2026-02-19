
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [BigInt64Array];
FuzzerInjectionPoint(2);
const v3 = { ...v2 };
FuzzerInjectionPoint(3);
v3.length = 1024;
FuzzerInjectionPoint(4);
const v4 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(5);
Reflect.preventExtensions(v3);
FuzzerInjectionPoint(6);
Reflect.apply(v4.includes, v3, v2);
FuzzerInjectionPoint(7);