
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
    function f9(a10) {
FuzzerInjectionPoint(6);
        `resizable${-0.0}p${F1}boolean${f9}-980${a7}m`;
FuzzerInjectionPoint(7);
        return -0.0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f9(f5);
FuzzerInjectionPoint(10);
    return f5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f5(F1, f5, f5);
FuzzerInjectionPoint(13);
v13(-0.0, v13, -0.0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);