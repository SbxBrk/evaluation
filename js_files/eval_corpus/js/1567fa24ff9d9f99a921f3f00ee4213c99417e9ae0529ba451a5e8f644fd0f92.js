
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends Set {

        constructor(a4, a5) {
FuzzerInjectionPoint(4);
        }

    }
FuzzerInjectionPoint(6);
    try { new C2(Set, f0); } catch (e) {}
FuzzerInjectionPoint(7);
    return C2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();