
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(2);
const v7 = {

    m(a2, a3, a4) {
FuzzerInjectionPoint(4);
        for (const v6 of a2 ?? v0) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return a4;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
try { v7.m(); } catch (e) {}