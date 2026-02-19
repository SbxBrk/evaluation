
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Array.fromAsync();
FuzzerInjectionPoint(3);
    const v7 = v6.constructor;
FuzzerInjectionPoint(4);
    try { new v7(a4); } catch (e) {}
FuzzerInjectionPoint(5);
    v6.then(Uint8Array, Array);
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1, Uint8Array, f1);
FuzzerInjectionPoint(9);