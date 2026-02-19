
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    p(a3, a4) {
FuzzerInjectionPoint(3);
        const t2 = "I";
FuzzerInjectionPoint(4);
        (delete t2[9]).normalize();
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C1();
FuzzerInjectionPoint(8);
const v13 = {

    p(a9, a10) {
FuzzerInjectionPoint(10);
        try {
FuzzerInjectionPoint(11);
            v7.p();
FuzzerInjectionPoint(12);
        } catch(e12) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return this;
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
v13["p"]();