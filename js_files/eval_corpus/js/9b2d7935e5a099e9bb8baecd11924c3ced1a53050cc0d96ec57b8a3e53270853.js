
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends BigUint64Array {

}
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
v3.length = 512;
FuzzerInjectionPoint(5);
v3[512] = C1;
FuzzerInjectionPoint(6);
const v4 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(7);
Reflect.preventExtensions(v3);
FuzzerInjectionPoint(8);
const v7 = [];
FuzzerInjectionPoint(9);
Reflect.apply(v4.includes, v3, v7);