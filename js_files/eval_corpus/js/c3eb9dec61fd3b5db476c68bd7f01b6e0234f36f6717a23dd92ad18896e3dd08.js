
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    d8.getExtrasBindingObject().setContinuationPreservedEmbedderData(20);
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f0();
FuzzerInjectionPoint(6);
v5();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(8);
v5();
FuzzerInjectionPoint(9);