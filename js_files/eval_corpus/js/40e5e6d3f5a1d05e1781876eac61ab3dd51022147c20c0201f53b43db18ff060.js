
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    for (let i8 = 0, i9 = 10; i9; i9--) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v17 = Math.atan(1000000000.0);
FuzzerInjectionPoint(6);
    const v18 = new DataView(v4);
FuzzerInjectionPoint(7);
    try { v18.getUint8(v17); } catch (e) {}
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v21 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
v21();
FuzzerInjectionPoint(14);