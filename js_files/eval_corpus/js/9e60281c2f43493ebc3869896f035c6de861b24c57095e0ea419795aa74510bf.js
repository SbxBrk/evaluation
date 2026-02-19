
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    a6?.d != 1.7976931348623157e+308;
FuzzerInjectionPoint(6);
    F0 >>> arguments;
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f3(f3(1.7976931348623157e+308, 1.7976931348623157e+308, 1.7976931348623157e+308), 1.7976931348623157e+308, 1.7976931348623157e+308);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(f3, v12, F0);
FuzzerInjectionPoint(12);