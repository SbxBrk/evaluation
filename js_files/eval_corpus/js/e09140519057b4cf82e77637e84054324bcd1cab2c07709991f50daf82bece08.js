
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    d8.getExtrasBindingObject(d8, d8, d8).setContinuationPreservedEmbedderData(20);
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = f1();
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(t4());
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);