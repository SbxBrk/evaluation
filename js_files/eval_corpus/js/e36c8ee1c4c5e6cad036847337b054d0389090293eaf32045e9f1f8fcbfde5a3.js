
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Date(1073741825);
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        this();
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(v5, "hour12", { configurable: true, enumerable: true, get: f6 });
FuzzerInjectionPoint(8);
    v5.toLocaleTimeString(1073741825, v5);
FuzzerInjectionPoint(9);
    return 1073741825;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f1(f1, f1); } catch (e) {}
FuzzerInjectionPoint(12);