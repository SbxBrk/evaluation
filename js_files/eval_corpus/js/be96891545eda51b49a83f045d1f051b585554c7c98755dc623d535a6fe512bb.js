
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    if (BigUint64Array <= Int16Array) {
FuzzerInjectionPoint(3);
        0 instanceof BigUint64Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return BigUint64Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);