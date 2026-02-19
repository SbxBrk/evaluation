
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        m(a2, a3) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                super.o();
FuzzerInjectionPoint(6);
            } catch(e5) {
FuzzerInjectionPoint(7);
                e5.stack;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return this;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    const v8 = v7.m();
FuzzerInjectionPoint(13);
    v8 ?? v8;
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();