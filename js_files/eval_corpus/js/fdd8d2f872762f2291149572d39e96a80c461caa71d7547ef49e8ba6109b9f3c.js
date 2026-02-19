
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    const v3 = [1000.0];
FuzzerInjectionPoint(4);
    const v4 = { ...v3 };
FuzzerInjectionPoint(5);
    v4.length = v1;
FuzzerInjectionPoint(6);
    const v5 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(7);
    Reflect.preventExtensions(v4);
FuzzerInjectionPoint(8);
    Reflect.apply(v5.includes, v4, v0);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);