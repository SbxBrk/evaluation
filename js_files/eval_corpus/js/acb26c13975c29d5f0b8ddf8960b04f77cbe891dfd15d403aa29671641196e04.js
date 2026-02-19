
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3;
FuzzerInjectionPoint(3);
    try { v3 = BigInt(); } catch (e) {}
FuzzerInjectionPoint(4);
    if (v3) {
FuzzerInjectionPoint(5);
        BigInt.asUintN(v3, v3);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return BigInt;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(BigInt);
FuzzerInjectionPoint(13);