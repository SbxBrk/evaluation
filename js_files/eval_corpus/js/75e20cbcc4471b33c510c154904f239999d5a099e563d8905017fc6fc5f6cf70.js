
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    function f6(a7) {
FuzzerInjectionPoint(5);
        WeakSet(v4);
FuzzerInjectionPoint(6);
        return v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v5, "set", { configurable: true, enumerable: true, value: f6 });
FuzzerInjectionPoint(9);
    const v11 = new Proxy(v4, v5);
FuzzerInjectionPoint(10);
    v11[4] = v11;
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Map.valueOf = f1;
FuzzerInjectionPoint(14);
try { Map.valueOf(); } catch (e) {}
FuzzerInjectionPoint(15);