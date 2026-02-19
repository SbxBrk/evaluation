
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = {

    m(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        ([{},WeakMap]).finally();
FuzzerInjectionPoint(4);
        return WeakMap;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
try { v9.m(); } catch (e) {}