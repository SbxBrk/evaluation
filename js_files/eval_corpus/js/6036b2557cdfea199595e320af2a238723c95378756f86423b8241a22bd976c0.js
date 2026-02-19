
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = new BigInt64Array(a2, a2, a2);
FuzzerInjectionPoint(3);
    const v5 = v4.lastIndexOf(f1, a2);
FuzzerInjectionPoint(4);
    v5 <= v5;
FuzzerInjectionPoint(5);
    const v8 = new BigUint64Array(3916);
FuzzerInjectionPoint(6);
    const v9 = v8[185];
FuzzerInjectionPoint(7);
    v9 >= v9;
FuzzerInjectionPoint(8);
    return BigUint64Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);