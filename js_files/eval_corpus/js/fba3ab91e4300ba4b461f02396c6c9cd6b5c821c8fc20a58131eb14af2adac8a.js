
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = {

    ...F0,

    get f() {
FuzzerInjectionPoint(7);
        for (const v3 of this) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v6 = ({}).constructor;
FuzzerInjectionPoint(13);
try { v6.values(v4); } catch (e) {}