
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7(a8, a9) {
FuzzerInjectionPoint(4);
        const v11 = Math.max(5.953204372678809e+307, a3);
FuzzerInjectionPoint(5);
        v11 | v11;
FuzzerInjectionPoint(6);
        return F1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f7();
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F1();
FuzzerInjectionPoint(12);
new F1();
FuzzerInjectionPoint(13);
new F1();
FuzzerInjectionPoint(14);