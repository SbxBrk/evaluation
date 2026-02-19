
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(4);
    const v6 = v5.setFloat64;
FuzzerInjectionPoint(5);
    try { v6(v3, 5); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);