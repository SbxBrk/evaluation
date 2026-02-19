
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    m(a3) {
FuzzerInjectionPoint(3);
        const v6 = constructor().Intl;
FuzzerInjectionPoint(4);
        const v7 = Array(v6);
FuzzerInjectionPoint(5);
        const t4 = v6.Segmenter;
FuzzerInjectionPoint(6);
        new t4(v7);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v10 = new C1();
FuzzerInjectionPoint(10);
try { v10.m(); } catch (e) {}