
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new SharedArrayBuffer();
FuzzerInjectionPoint(3);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(4);
    try { v5.getUint8(-3.7362199168725684e+307); } catch (e) {}
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
const v8 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(10);
v8();
FuzzerInjectionPoint(11);