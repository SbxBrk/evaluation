
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = `
FuzzerInjectionPoint(3);
        const v8 = {

            m(a3, a4) {
FuzzerInjectionPoint(5);
                try {
FuzzerInjectionPoint(6);
                    super.o();
FuzzerInjectionPoint(7);
                } catch(e6) {
FuzzerInjectionPoint(8);
                    e6.stack;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                return v1;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        v8.m(v1, v1);
FuzzerInjectionPoint(14);
    `;
FuzzerInjectionPoint(15);
    eval(v1);
FuzzerInjectionPoint(16);
    return eval;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();