
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [-1000000000.0,5.0,1.0,-Infinity,0.0,0.32442801593851056];
FuzzerInjectionPoint(5);
const v2 = [1.7976931348623157e+308];
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    try { f0(a4, ...v1, ...f0); } catch (e) {}
FuzzerInjectionPoint(8);
    v1.__proto__ = v2;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);