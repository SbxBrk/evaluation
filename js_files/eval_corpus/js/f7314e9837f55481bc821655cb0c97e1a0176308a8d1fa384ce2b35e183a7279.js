
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        !Math.abs(-5.918996314904348) & -4294967297;
FuzzerInjectionPoint(5);
        return a8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6();
FuzzerInjectionPoint(8);
    f6(F0, F0, F0);
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(10);
    f6(F0, a4, a4);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(13);