
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = v0.keys;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    let v3;
FuzzerInjectionPoint(5);
    try { v3 = v1(f2, v1, v0, f2, v1); } catch (e) {}
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2.prototype.constructor();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);