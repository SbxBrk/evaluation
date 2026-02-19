
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = d8.getExtrasBindingObject(d8);
FuzzerInjectionPoint(3);
    v2.getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(4);
    let v4;
FuzzerInjectionPoint(5);
    try { v4 = v2.getContinuationPreservedEmbedderData(); } catch (e) {}
FuzzerInjectionPoint(6);
    eval(v4);
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const t8 = f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(t8());
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);