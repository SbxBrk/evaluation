
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v3 = a2 == a2;
FuzzerInjectionPoint(4);
        function f4() {
FuzzerInjectionPoint(5);
            const v11 = {

                m(a6, a7) {
FuzzerInjectionPoint(7);
                    try {
FuzzerInjectionPoint(8);
                        super.o();
FuzzerInjectionPoint(9);
                    } catch(e9) {
FuzzerInjectionPoint(10);
                        e9.stack;
FuzzerInjectionPoint(11);
                    }
FuzzerInjectionPoint(12);
                    return this;
FuzzerInjectionPoint(13);
                },

            };
FuzzerInjectionPoint(15);
            return v11.m();
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f4.call(v3);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C0(C0);