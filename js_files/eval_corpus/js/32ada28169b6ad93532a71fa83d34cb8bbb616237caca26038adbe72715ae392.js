
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = +F2;
FuzzerInjectionPoint(6);
    try { Array.apply(v7, v7); } catch (e) {}
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);