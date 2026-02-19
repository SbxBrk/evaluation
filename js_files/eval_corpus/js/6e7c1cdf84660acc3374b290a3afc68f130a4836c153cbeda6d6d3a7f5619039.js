
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    get f() {
FuzzerInjectionPoint(3);
        for (const v1 of this) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
const v4 = ({}).constructor;
FuzzerInjectionPoint(9);
try { v4.values(v2); } catch (e) {}