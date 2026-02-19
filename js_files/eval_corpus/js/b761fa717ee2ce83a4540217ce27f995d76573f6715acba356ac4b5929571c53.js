
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(3);
    const v3 = v2.getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(4);
    class C4 {

        constructor(a6, a7) {
FuzzerInjectionPoint(6);
            super.p();
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    v2.getContinuationPreservedEmbedderData(f0, f0, f0, v3, C4);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const t11 = f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(t11());
FuzzerInjectionPoint(14);
f0();