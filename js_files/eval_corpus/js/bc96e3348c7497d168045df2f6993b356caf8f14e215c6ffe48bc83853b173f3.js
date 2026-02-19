
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v4 = d8.getExtrasBindingObject(d8, d8, d8, f2);
FuzzerInjectionPoint(5);
    let v5;
FuzzerInjectionPoint(6);
    try { v5 = v4.getContinuationPreservedEmbedderData(); } catch (e) {}
FuzzerInjectionPoint(7);
    v4.getContinuationPreservedEmbedderData(v4, f2, f2, f2, d8, C1);
FuzzerInjectionPoint(8);
    eval(v5);
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(t10());
FuzzerInjectionPoint(13);
f2();