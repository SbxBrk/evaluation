
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    new Int8Array(1347059901);
FuzzerInjectionPoint(3);
    const v4 = /Z()D{z}?/mdi;
FuzzerInjectionPoint(4);
    try { v4(f0, v4); } catch (e) {}
FuzzerInjectionPoint(5);
    return Int8Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);