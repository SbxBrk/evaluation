
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v5 = new ArrayBuffer(a3, ArrayBuffer);
FuzzerInjectionPoint(5);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(6);
    try { v7.setFloat16(C0); } catch (e) {}
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f1(f1, C0);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v9, v9);