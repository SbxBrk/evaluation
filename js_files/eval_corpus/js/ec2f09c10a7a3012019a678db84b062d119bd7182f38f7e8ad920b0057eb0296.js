
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    o(a2) {
FuzzerInjectionPoint(3);
        let v3 = 0;
FuzzerInjectionPoint(4);
        while ((() => {
FuzzerInjectionPoint(5);
                const v5 = v3 < 30271;
FuzzerInjectionPoint(6);
                const v7 = {

                    valueOf() {
FuzzerInjectionPoint(8);
                        return v5;
FuzzerInjectionPoint(9);
                    },

                };
FuzzerInjectionPoint(11);
                return v5;
FuzzerInjectionPoint(12);
            })()) {
FuzzerInjectionPoint(13);
            v3++;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v9 = new C0();
FuzzerInjectionPoint(18);
v9.o();