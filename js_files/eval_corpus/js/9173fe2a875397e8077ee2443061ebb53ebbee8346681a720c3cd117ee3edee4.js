
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(199);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    try { a5.apply(a5, v2); } catch (e) {}
FuzzerInjectionPoint(4);
    eval();
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f3(f3, f3);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(9);
v10(f3, f3);
FuzzerInjectionPoint(10);