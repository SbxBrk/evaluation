
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = d8.getExtrasBindingObject().getContinuationPreservedEmbedderData(d8, f0);
FuzzerInjectionPoint(3);
    v3 ^ v3;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const t5 = f0();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(t5());
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);