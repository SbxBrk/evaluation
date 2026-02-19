
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            return f6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        function f7(a8) {
FuzzerInjectionPoint(10);
            return f6;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        Object.defineProperty(this, "toString", { get: f6, set: f7 });
FuzzerInjectionPoint(13);
        try { this.__defineSetter__(this, Map); } catch (e) {}
FuzzerInjectionPoint(14);
    }

    valueOf(a11, a12, a13) {
FuzzerInjectionPoint(16);
        Object.defineProperty(Map, f0, { get: f0 });
FuzzerInjectionPoint(17);
        return f0;
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C2();
FuzzerInjectionPoint(21);
new C2();