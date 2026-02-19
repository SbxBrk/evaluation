
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    h: "object",

    toString(a3) {
FuzzerInjectionPoint(4);
        with (this) {
FuzzerInjectionPoint(5);
            super.setYear(h, -1000.0, new.target);
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
class C8 {

}
FuzzerInjectionPoint(12);
const v10 = Int8Array.constructor;
FuzzerInjectionPoint(13);
try { v10(C8, v10, C8, C8, v10, v7); } catch (e) {}