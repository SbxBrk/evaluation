
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static #n(a3) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
        const t0 = -338242185;
FuzzerInjectionPoint(5);
        t0();
FuzzerInjectionPoint(6);
        } catch (e) {}
FuzzerInjectionPoint(7);
    }

    m(a6, a7) {
FuzzerInjectionPoint(9);
        (-9223372036854775807) ** -12;
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
class C11 {

}
FuzzerInjectionPoint(14);
const v12 = C11.toString(C11);
FuzzerInjectionPoint(15);
try { v12.search(C1); } catch (e) {}