
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        a5.apply(BigUint64Array, f2, f2, a6);
FuzzerInjectionPoint(4);
        a5();
FuzzerInjectionPoint(5);
        arguments.callee();
FuzzerInjectionPoint(6);
        BigUint64Array[arguments] &= -1e-15;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { new Promise(a3); } catch (e) {}
FuzzerInjectionPoint(9);
    new Promise(f4);
FuzzerInjectionPoint(10);
    return -1e-15;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v15 = f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v15);
FuzzerInjectionPoint(16);