
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(3);
    v2.getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(4);
    g = 2496;
FuzzerInjectionPoint(5);
    g = 257;
FuzzerInjectionPoint(6);
    v2.getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(t8());
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);