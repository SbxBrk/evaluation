
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = d8.getExtrasBindingObject().getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(3);
    v5 ?? v5;
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0();
FuzzerInjectionPoint(7);
f0(f0, v7);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v7, v7);
FuzzerInjectionPoint(10);