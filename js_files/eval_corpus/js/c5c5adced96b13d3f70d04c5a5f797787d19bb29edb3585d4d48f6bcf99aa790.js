
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try { v2 = Uint32Array.set(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v5 = v2 << 322481016;
FuzzerInjectionPoint(5);
    Math.ceil(v2);
FuzzerInjectionPoint(6);
    Math.log(v5);
FuzzerInjectionPoint(7);
    v5 ** 322481016;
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