
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v4 = JSON.stringify(v2);
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    parseInt(v4);
FuzzerInjectionPoint(8);
    return parseInt;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5(v2, f5, v2);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);