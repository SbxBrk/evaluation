
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = d8.getExtrasBindingObject(f1, 6, d8, 6, d8);
FuzzerInjectionPoint(3);
    v3.setContinuationPreservedEmbedderData(v3, v3, v3, v3, v3);
FuzzerInjectionPoint(4);
    let v5;
FuzzerInjectionPoint(5);
    try { v5 = v3.setContinuationPreservedEmbedderData(6); } catch (e) {}
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        return [v5];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(t10());
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);