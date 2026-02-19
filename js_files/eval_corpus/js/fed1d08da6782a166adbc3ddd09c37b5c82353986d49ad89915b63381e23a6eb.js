
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v3;
FuzzerInjectionPoint(3);
    try { v3 = Uint8Array.at(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v4 = new Uint8Array(v3, 8);
FuzzerInjectionPoint(5);
    v4.length;
FuzzerInjectionPoint(6);
    v4[264] = v3;
FuzzerInjectionPoint(7);
    g = 8;
FuzzerInjectionPoint(8);
    return 8;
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