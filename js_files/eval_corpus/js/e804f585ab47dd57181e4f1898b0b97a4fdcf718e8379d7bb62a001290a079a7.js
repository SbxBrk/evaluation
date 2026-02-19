
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C6 {

        o(a8) {
FuzzerInjectionPoint(7);
            let v9 = 0;
FuzzerInjectionPoint(8);
            while ((() => {
FuzzerInjectionPoint(9);
                    const v11 = v9 < 30271;
FuzzerInjectionPoint(10);
                    const v13 = {

                        valueOf() {
FuzzerInjectionPoint(12);
                            return v11;
FuzzerInjectionPoint(13);
                        },

                    };
FuzzerInjectionPoint(15);
                    return v11;
FuzzerInjectionPoint(16);
                })()) {
FuzzerInjectionPoint(17);
                F4 || a8;
FuzzerInjectionPoint(18);
                v9++;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
        }

    }
FuzzerInjectionPoint(22);
    const v16 = new C6();
FuzzerInjectionPoint(23);
    v16.o();
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0(f0, f0, f0);