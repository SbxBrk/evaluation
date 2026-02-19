
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    try { new a1(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    const v5 = new Proxy(f0, v3);
FuzzerInjectionPoint(5);
    v5.prototype = v5;
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);