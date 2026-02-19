
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65537];
FuzzerInjectionPoint(2);
const v1 = /4/mui;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    v0.unshift(4294967296);
FuzzerInjectionPoint(5);
    try { (4294967296).toString(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(6);
    Math.ceil(v1);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);