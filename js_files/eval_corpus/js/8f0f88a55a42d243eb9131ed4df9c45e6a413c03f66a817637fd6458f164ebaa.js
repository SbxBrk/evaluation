
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v16 = {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        class C4 {

            constructor(a6, a7) {
FuzzerInjectionPoint(5);
                try {
FuzzerInjectionPoint(6);
                    super.p();
FuzzerInjectionPoint(7);
                } catch(e9) {
FuzzerInjectionPoint(8);
                    e9.constructor = EvalError;
FuzzerInjectionPoint(9);
                    const t6 = e9.constructor;
FuzzerInjectionPoint(10);
                    this.b = t6();
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
        const v12 = new C4();
FuzzerInjectionPoint(15);
        d8.serializer.serialize(v12);
FuzzerInjectionPoint(16);
        return EvalError;
FuzzerInjectionPoint(17);
    },

};
FuzzerInjectionPoint(19);
v16.p();