
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    class C3 extends Set {

        constructor(a5, a6) {
FuzzerInjectionPoint(4);
            return Math.asin(135);
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    try { new C3(); } catch (e) {}
FuzzerInjectionPoint(8);
    return Set;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();