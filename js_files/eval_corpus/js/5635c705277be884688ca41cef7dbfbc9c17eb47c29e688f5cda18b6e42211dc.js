
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = d8.getExtrasBindingObject(d8, d8, d8, d8, d8);
FuzzerInjectionPoint(3);
    v2.getContinuationPreservedEmbedderData(f0, d8, f0, f0, v2);
FuzzerInjectionPoint(4);
    v2.getContinuationPreservedEmbedderData(f0, f0);
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const t6 = f0();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(t6());
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);