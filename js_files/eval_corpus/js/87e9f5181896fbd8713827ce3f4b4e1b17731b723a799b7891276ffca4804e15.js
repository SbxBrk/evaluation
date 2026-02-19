
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(5);
        function f4(a5) {
FuzzerInjectionPoint(6);
            return a3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        this[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
        try { this.__defineGetter__(this, C0); } catch (e) {}
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C1(C1);