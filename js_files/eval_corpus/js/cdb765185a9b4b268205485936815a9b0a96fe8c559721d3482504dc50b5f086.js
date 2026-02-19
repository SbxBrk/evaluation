
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2,-55993,50444,65535,1,-1073741824,-1024];
FuzzerInjectionPoint(2);
const v5 = {

    n(a2, a3, a4) {
FuzzerInjectionPoint(4);
        a2.length %= a4;
FuzzerInjectionPoint(5);
        return a3;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
try { v5.n(v0); } catch (e) {}