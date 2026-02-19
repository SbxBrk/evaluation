
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    v3.has = v3;
FuzzerInjectionPoint(5);
    const v5 = new Proxy(v2, v3);
FuzzerInjectionPoint(6);
    v5.concat();
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f0(f0); } catch (e) {}
FuzzerInjectionPoint(10);