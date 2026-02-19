
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { this.expm1(); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
F0.prototype = F0;
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    v4 instanceof v4;
FuzzerInjectionPoint(9);
    return f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%PrepareFunctionForOptimization(f5);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);