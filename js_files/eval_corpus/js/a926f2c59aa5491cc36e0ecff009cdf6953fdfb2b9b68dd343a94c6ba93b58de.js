
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        class C6 {

            static o(a8, a9) {
FuzzerInjectionPoint(5);
                const v10 = `
FuzzerInjectionPoint(6);
                    class C11 {
FuzzerInjectionPoint(7);
                        n(a13, a14) {
FuzzerInjectionPoint(8);
                            this.#d = a14;
FuzzerInjectionPoint(9);
                        }
FuzzerInjectionPoint(10);
                    }
FuzzerInjectionPoint(11);
                `;
FuzzerInjectionPoint(12);
                eval(v10);
FuzzerInjectionPoint(13);
            }

        }
FuzzerInjectionPoint(15);
        const v17 = new C6();
FuzzerInjectionPoint(16);
        const v18 = v17.constructor;
FuzzerInjectionPoint(17);
        try { v18.o(); } catch (e) {}
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C0();