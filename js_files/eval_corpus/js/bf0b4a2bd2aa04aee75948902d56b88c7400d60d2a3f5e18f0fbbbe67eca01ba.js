
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static o(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = `
FuzzerInjectionPoint(4);
            class C5 {
FuzzerInjectionPoint(5);
                n(a7, a8) {
FuzzerInjectionPoint(6);
                    this.#d = a8;
FuzzerInjectionPoint(7);
                }
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        `;
FuzzerInjectionPoint(10);
        eval(v4);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v11 = new C0();
FuzzerInjectionPoint(14);
const v12 = v11.constructor;
FuzzerInjectionPoint(15);
try { v12.o(); } catch (e) {}