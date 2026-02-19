
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        try { new a2(); } catch (e) {}
FuzzerInjectionPoint(4);
        __proto__[Symbol] = C0;
FuzzerInjectionPoint(5);
        class C7 {

        }
FuzzerInjectionPoint(7);
        __proto__ -= C7;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C0(C0);