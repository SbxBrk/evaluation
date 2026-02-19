
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v5 = d8.getExtrasBindingObject(C0, d8, C0, C0);
FuzzerInjectionPoint(5);
    v5.setContinuationPreservedEmbedderData(C0);
FuzzerInjectionPoint(6);
    const v7 = v5.getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(7);
    return v7.isPrototypeOf(v7);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1(), C0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();