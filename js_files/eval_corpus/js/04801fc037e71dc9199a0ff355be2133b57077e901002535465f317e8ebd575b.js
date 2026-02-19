
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    const v3 = new Uint32Array(v2, v2, v2);
FuzzerInjectionPoint(4);
    const v4 = v3.values();
FuzzerInjectionPoint(5);
    const v5 = v4.next;
FuzzerInjectionPoint(6);
    try { v5.call(v2); } catch (e) {}
FuzzerInjectionPoint(7);
    return v4;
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