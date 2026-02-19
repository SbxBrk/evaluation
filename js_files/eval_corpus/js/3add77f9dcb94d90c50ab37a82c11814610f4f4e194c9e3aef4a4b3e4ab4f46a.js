
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = {

    ...F0,

    get b() {
FuzzerInjectionPoint(7);
        function f3(a4) {
FuzzerInjectionPoint(8);
            return a4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        this[Symbol] = f3;
FuzzerInjectionPoint(11);
        return f3;
FuzzerInjectionPoint(12);
    },

    get f() {
FuzzerInjectionPoint(14);
        for (const v7 of this) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return F0;
FuzzerInjectionPoint(17);
    },

};
FuzzerInjectionPoint(19);
const v10 = ({}).constructor;
FuzzerInjectionPoint(20);
try { v10.values(v8); } catch (e) {}