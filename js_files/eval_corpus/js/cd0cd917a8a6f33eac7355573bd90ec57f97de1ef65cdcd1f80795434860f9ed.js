
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer(a2, ArrayBuffer);
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = new DataView(v4);
FuzzerInjectionPoint(6);
    try { v7.setFloat64(a1, a1); } catch (e) {}
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0, f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);