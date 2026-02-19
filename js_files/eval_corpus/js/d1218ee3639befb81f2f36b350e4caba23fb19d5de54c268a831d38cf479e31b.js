
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -65537;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0--;
FuzzerInjectionPoint(4);
    const v4 = new ArrayBuffer();
FuzzerInjectionPoint(5);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(6);
    try { v6.setInt32(v0, v0); } catch (e) {}
FuzzerInjectionPoint(7);
    [-268435456,12,268435439,14141,19968442,64,56122303,7];
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);