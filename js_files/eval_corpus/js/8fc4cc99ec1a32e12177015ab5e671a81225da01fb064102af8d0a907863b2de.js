
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = new BigUint64Array(3916);
FuzzerInjectionPoint(3);
    const v5 = v4[185];
FuzzerInjectionPoint(4);
    return v5 >= v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(f1);
FuzzerInjectionPoint(7);
f1(f1);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);