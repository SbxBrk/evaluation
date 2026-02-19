
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(4);
    try { v7.getFloat16(WeakSet); } catch (e) {}
FuzzerInjectionPoint(5);
    return DataView;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1(WeakSet, WeakSet), WeakSet);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);