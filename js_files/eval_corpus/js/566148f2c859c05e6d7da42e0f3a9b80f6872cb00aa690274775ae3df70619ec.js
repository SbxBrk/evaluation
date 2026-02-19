
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    toString(a1, a2, a3, a4) {
FuzzerInjectionPoint(3);
        ([{}]).finally();
FuzzerInjectionPoint(4);
        return eval();
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
try { v10.toString(v10, v10, v10, v10, v10); } catch (e) {}