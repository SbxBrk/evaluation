
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = Math.atan2(undefined, 1000.0);
FuzzerInjectionPoint(3);
    function F8(a10, a11) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F8(v7);
FuzzerInjectionPoint(7);
    return undefined;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f1();
FuzzerInjectionPoint(10);
f1(v13, f1, v13);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);