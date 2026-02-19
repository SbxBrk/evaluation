
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
[449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    try { F0.toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(8);
    let v10 = 10;
FuzzerInjectionPoint(9);
    for (; v10--;) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return undefined;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);