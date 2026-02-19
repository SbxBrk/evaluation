
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = d8.getExtrasBindingObject(d8);
FuzzerInjectionPoint(3);
    v3.setContinuationPreservedEmbedderData(f1, 20, f1, 20, v3);
FuzzerInjectionPoint(4);
    v3.setContinuationPreservedEmbedderData(20);
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const t6 = f1();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(t6());
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);