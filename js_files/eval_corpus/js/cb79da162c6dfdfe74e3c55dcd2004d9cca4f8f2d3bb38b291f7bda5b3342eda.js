
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v15 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        class C3 {

            constructor(a5, a6) {
FuzzerInjectionPoint(5);
                try {
FuzzerInjectionPoint(6);
                    super.p();
FuzzerInjectionPoint(7);
                } catch(e8) {
FuzzerInjectionPoint(8);
                    const t5 = e8.constructor;
FuzzerInjectionPoint(9);
                    const v10 = t5();
FuzzerInjectionPoint(10);
                    v10.name = v10;
FuzzerInjectionPoint(11);
                    this.b = v10;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
            }

        }
FuzzerInjectionPoint(15);
        const v11 = new C3(C3, a1);
FuzzerInjectionPoint(16);
        d8.serializer.serialize(v11);
FuzzerInjectionPoint(17);
        return d8;
FuzzerInjectionPoint(18);
    },

};
FuzzerInjectionPoint(20);
try { v15.p(v15, v15, v15); } catch (e) {}