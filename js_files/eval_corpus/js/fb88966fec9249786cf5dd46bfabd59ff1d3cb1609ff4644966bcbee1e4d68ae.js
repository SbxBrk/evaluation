
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
try { v1(); } catch (e) {}
FuzzerInjectionPoint(3);
const v9 = {

    m(a4, a5, a6) {
FuzzerInjectionPoint(5);
        for (const v7 of a6) {
FuzzerInjectionPoint(6);
            function f8() {
FuzzerInjectionPoint(7);
                return a5;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a6;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
function F10(a12, a13) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    a12.split.constructor;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try {
FuzzerInjectionPoint(18);
const t0 = "a";
FuzzerInjectionPoint(19);
t0(false);
FuzzerInjectionPoint(20);
} catch (e) {}
FuzzerInjectionPoint(21);
const v19 = (a20, a21, a22) => {
FuzzerInjectionPoint(22);
    return a20;
FuzzerInjectionPoint(23);
};