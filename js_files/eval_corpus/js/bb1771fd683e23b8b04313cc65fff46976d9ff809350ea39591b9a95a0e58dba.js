
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    for (let i9 = 0, i10 = 10; i10; i10--) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v16 = new DataView(v5);
FuzzerInjectionPoint(6);
    try { v16.setFloat16(-39829); } catch (e) {}
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v18 = f1();
FuzzerInjectionPoint(10);
const v19 = f1(f1, v18);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v18, v19);
FuzzerInjectionPoint(13);