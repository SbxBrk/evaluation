
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Proxy(a1, Reflect);
FuzzerInjectionPoint(3);
    try { v6(v6); } catch (e) {}
FuzzerInjectionPoint(4);
    const v8 = { ...v6 };
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(8);