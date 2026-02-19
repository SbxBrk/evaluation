
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v4 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(4);
    const v5 = v4.fill(v1);
FuzzerInjectionPoint(5);
    try { v5.reduceRight(a3); } catch (e) {}
FuzzerInjectionPoint(6);
    const v7 = v4.pop();
FuzzerInjectionPoint(7);
    v7[3815] = v7;
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(f2(v1));
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);