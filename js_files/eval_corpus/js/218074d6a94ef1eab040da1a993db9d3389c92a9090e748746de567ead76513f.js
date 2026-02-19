
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [225475.11680262,-1.50145293888221e+308,0.0,-1.0,-909993.4397013041,947919.4513790805,-3.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    try { v0(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v4 = Symbol.match;
FuzzerInjectionPoint(5);
    v4 == v4;
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);