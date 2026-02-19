
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v6 = new ArrayBuffer();
FuzzerInjectionPoint(5);
    const v8 = new DataView(v6);
FuzzerInjectionPoint(6);
    try { v8.setFloat16(129, a3, a3); } catch (e) {}
FuzzerInjectionPoint(7);
    return DataView;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1(), 129);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);