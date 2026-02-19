
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    let v2;
FuzzerInjectionPoint(4);
    try { v2 = v1.o(v1, f0, f0); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
        Math.ceil(!v3);
FuzzerInjectionPoint(7);
        v3 %= v2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);