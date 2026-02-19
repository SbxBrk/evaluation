
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-15,203761659,-4294967297,-9223372036854775807,256,-4294967296,6,65537];
FuzzerInjectionPoint(2);
const v3 = {

    set d(a2) {
FuzzerInjectionPoint(4);
        this.length = this;
FuzzerInjectionPoint(5);
    },

    __proto__: v0,

};
FuzzerInjectionPoint(8);
v3.d = v3;
FuzzerInjectionPoint(9);
try { v3.indexOf(); } catch (e) {}