
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static #toString(a3) {
FuzzerInjectionPoint(3);
        const v4 = {};
FuzzerInjectionPoint(4);
    }

    constructor(a6) {
FuzzerInjectionPoint(6);
        for (let v7 = 0; v7 < 25; v7++) {
FuzzerInjectionPoint(7);
            class C10 extends Date {

                constructor(a12, a13) {
FuzzerInjectionPoint(9);
                    super(-12);
FuzzerInjectionPoint(10);
                    try { a12(-12, a13, -12); } catch (e) {}
FuzzerInjectionPoint(11);
                    [-484650.3532841231,-Infinity,-451754.58086045575,-4.0,-9.547215675110424e+307,-1000000.0,Infinity];
FuzzerInjectionPoint(12);
                }

            }
FuzzerInjectionPoint(14);
            new C10();
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }

    valueOf(a18) {
FuzzerInjectionPoint(18);
        this.#toString();
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C1();
FuzzerInjectionPoint(22);
new C1();