
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000.0];
FuzzerInjectionPoint(2);
const v4 = [BigInt64Array];
FuzzerInjectionPoint(3);
const v5 = { ...v1 };
FuzzerInjectionPoint(4);
v5.length = 1024;
FuzzerInjectionPoint(5);
const v6 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(6);
Reflect.preventExtensions(v5);
FuzzerInjectionPoint(7);
Reflect.apply(v6.includes, v5, v4);
FuzzerInjectionPoint(8);