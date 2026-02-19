
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    v3[245] = v1;
FuzzerInjectionPoint(5);
    v3.length = 512;
FuzzerInjectionPoint(6);
    const v4 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(7);
    Reflect.preventExtensions(v3);
FuzzerInjectionPoint(8);
    return Reflect.apply(v4.includes, v3, v1);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);