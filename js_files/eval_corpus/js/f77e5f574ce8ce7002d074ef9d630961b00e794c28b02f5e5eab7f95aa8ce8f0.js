
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = v1.constructor;
FuzzerInjectionPoint(4);
    const v7 = v6.values(f2);
FuzzerInjectionPoint(5);
    try { v7.reduceRight(v7); } catch (e) {}
FuzzerInjectionPoint(6);
    const v10 = d8.getExtrasBindingObject(v7, d8, v6, BigUint64Array);
FuzzerInjectionPoint(7);
    v10.setContinuationPreservedEmbedderData(BigUint64Array);
FuzzerInjectionPoint(8);
    let v12 = v10.getContinuationPreservedEmbedderData();
FuzzerInjectionPoint(9);
    v12--;
FuzzerInjectionPoint(10);
    return f2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f2(v1, v1, f2());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v1, v15, v1);
FuzzerInjectionPoint(15);