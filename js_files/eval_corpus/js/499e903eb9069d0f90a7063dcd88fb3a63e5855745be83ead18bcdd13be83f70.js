
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

        constructor(a3) {
FuzzerInjectionPoint(4);
            Object.defineProperty(this, "p26", { set: C1 });
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    536870912 > -1422665183n;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();