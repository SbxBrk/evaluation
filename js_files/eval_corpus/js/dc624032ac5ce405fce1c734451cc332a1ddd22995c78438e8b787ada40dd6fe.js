
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = "a";
FuzzerInjectionPoint(5);
    v2 = t0("a", f0, f0, "a", f0);
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    v2 - -25511625;
FuzzerInjectionPoint(8);
    return -25511625;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);