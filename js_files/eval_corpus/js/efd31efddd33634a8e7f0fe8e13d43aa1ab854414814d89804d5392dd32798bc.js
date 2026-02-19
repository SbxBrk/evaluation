
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    Uint8Array.prototype;
FuzzerInjectionPoint(5);
    const v7 = new Uint8Array();
FuzzerInjectionPoint(6);
    v7[741];
FuzzerInjectionPoint(7);
    try { new Array(-65535); } catch (e) {}
FuzzerInjectionPoint(8);
    Array.isArray(f1);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);