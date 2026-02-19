
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(3);
    v2.getContinuationPreservedEmbedderData(v2, v2, f0, d8);
FuzzerInjectionPoint(4);
    class C4 {

    }
FuzzerInjectionPoint(6);
    function f5(a6) {
FuzzerInjectionPoint(7);
        for (const v7 in C4) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v2.getContinuationPreservedEmbedderData(d8, C4);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(t13());
FuzzerInjectionPoint(16);
f0();