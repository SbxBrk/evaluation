
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0.prototype &= BigInt64Array instanceof f0;
FuzzerInjectionPoint(4);
    } catch(e3) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = f0();
FuzzerInjectionPoint(9);
const v5 = v4();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(v4);
FuzzerInjectionPoint(11);
v5(v4, f0, f0);
FuzzerInjectionPoint(12);