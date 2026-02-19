
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1.apply(); } catch (e) {}
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return f5 === null ? f5 : null;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(7);
    f5();
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f0(f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
v10(v10, f0, f0);
FuzzerInjectionPoint(13);