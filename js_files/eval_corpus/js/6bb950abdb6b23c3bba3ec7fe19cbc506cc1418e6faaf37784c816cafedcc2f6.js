
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
    const v8 = {};
FuzzerInjectionPoint(4);
    function f9(a10) {
FuzzerInjectionPoint(5);
        return f4(1000, -2019327355, 963);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v8, "set", { configurable: true, enumerable: true, value: f9 });
FuzzerInjectionPoint(8);
    const v13 = new Proxy(v7, v8);
FuzzerInjectionPoint(9);
    v13.indexOf();
FuzzerInjectionPoint(10);
    v13[4] = v13;
FuzzerInjectionPoint(11);
    return Proxy;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Map.valueOf = f4;
FuzzerInjectionPoint(14);
try { Map.valueOf(); } catch (e) {}
FuzzerInjectionPoint(15);