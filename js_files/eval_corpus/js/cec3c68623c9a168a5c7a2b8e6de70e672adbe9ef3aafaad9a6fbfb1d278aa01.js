
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(2);
const v2 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(3);
const v9 = {

    m(a4, a5, a6) {
FuzzerInjectionPoint(5);
        return a6.prototype.toTimeString();
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v9.m(v1, v2, Date); } catch (e) {}