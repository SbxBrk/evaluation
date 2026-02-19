
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(3);
    v2.getContinuationPreservedEmbedderData(v2, v2, v2, v2, d8);
FuzzerInjectionPoint(4);
    eval(v2).getContinuationPreservedEmbedderData();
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