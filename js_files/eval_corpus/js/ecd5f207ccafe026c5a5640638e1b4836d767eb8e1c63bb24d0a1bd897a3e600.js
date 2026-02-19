
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(3);
    function F5(a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        a8.arguments;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F5(v4, F5, a2);
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v12 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v12, v12, f0);
FuzzerInjectionPoint(14);