
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = "p" + 1579;
FuzzerInjectionPoint(3);
    const v7 = v6[3];
FuzzerInjectionPoint(4);
    v7[0] = v7;
FuzzerInjectionPoint(5);
    BigUint64Array[v6] = 1579;
FuzzerInjectionPoint(6);
    return "p";
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2(1579, 1579);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);