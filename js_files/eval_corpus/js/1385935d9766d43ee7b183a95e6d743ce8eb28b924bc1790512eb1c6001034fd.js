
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
        eval();
FuzzerInjectionPoint(10);
        function f12(a13) {
FuzzerInjectionPoint(11);
            return a13;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f12(eval);
FuzzerInjectionPoint(14);
        (-4294967297) ** -12;
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
class C16 {

}
FuzzerInjectionPoint(19);
const v17 = C16.toString();
FuzzerInjectionPoint(20);
try { v17.search(C1); } catch (e) {}