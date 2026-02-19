
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(3);
    const v3 = v2.getContinuationPreservedEmbedderData(v2, v2, f0, f0);
FuzzerInjectionPoint(4);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
        return a5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4(v3);
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(t9());
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);