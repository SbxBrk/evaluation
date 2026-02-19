
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    const v4 = {};
FuzzerInjectionPoint(5);
    v4.has = v4;
FuzzerInjectionPoint(6);
    const v6 = new Proxy(v2, v4);
FuzzerInjectionPoint(7);
    with (v6) {
FuzzerInjectionPoint(8);
        v3[9] = d;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return Proxy;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(13);