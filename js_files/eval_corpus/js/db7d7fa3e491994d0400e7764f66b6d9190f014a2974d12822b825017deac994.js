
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
            return a3;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v7.m();
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
async function f9(a10, a11, a12) {
FuzzerInjectionPoint(16);
    return a10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f9().finally(f0);