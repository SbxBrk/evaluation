
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3;
FuzzerInjectionPoint(3);
    try { v3 = BigInt(); } catch (e) {}
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(BigInt);
FuzzerInjectionPoint(7);
const v5 = f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v5);
FuzzerInjectionPoint(10);