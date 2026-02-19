
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new ArrayBuffer(5, ArrayBuffer);
FuzzerInjectionPoint(3);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(4);
    const v6 = v5.setFloat64;
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = v6(v3, 5, v6); } catch (e) {}
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);