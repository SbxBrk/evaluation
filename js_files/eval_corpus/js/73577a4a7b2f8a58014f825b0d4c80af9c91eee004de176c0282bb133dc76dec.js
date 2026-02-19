
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v5 = d8.getExtrasBindingObject(a2, f1, f1, f1);
FuzzerInjectionPoint(5);
    const v6 = v5.setContinuationPreservedEmbedderData(C0);
FuzzerInjectionPoint(6);
    const t5 = v5.getContinuationPreservedEmbedderData(v6, v6);
FuzzerInjectionPoint(7);
    new t5(f1, v5, a3, C0);
FuzzerInjectionPoint(8);
    return C0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1();
FuzzerInjectionPoint(11);
const v10 = f1(v9, v9);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v10, v10);