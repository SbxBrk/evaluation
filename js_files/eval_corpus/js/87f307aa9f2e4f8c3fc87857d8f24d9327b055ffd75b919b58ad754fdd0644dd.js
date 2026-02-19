
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(3);
    const v7 = v6.trimRight;
FuzzerInjectionPoint(4);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(5);
    v6.codePointAt(v7);
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const v12 = f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(12);
v12(v12, v12, f0);
FuzzerInjectionPoint(13);