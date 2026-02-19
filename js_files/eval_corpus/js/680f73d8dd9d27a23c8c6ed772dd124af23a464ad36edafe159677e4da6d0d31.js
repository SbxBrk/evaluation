
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v6 = BigInt(-1.0) <= 1073741823n;
FuzzerInjectionPoint(3);
    const v7 = {};
FuzzerInjectionPoint(4);
    try { v7.m(v6); } catch (e) {}
FuzzerInjectionPoint(5);
    return BigInt;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);