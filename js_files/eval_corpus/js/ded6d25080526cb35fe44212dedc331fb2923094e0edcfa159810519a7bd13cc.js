
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return undefined >>> undefined;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0.prototype;
FuzzerInjectionPoint(5);
v3.constructor(v3);
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);