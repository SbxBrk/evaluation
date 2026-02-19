
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1.apply(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v8 = [-128 >>> "-767161113"];
FuzzerInjectionPoint(4);
    try { v8.reduceRight(a3); } catch (e) {}
FuzzerInjectionPoint(5);
    v8[0] = v8;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f0(f0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v10, f0, f0);
FuzzerInjectionPoint(11);