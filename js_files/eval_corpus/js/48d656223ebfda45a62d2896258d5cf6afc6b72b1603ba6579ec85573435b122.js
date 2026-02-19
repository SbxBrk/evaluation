
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Error;
FuzzerInjectionPoint(2);
t0.stackTraceLimit = -4294967295;
FuzzerInjectionPoint(3);
const v10 = {

    toString(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
        a8(a8, a6, a8, this);
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
try { v10.toString(); } catch (e) {}