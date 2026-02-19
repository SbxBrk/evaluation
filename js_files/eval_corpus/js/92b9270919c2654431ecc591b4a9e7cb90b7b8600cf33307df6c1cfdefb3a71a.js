
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v10 = {

    [F1]: "undefined",

    set g(a7) {
FuzzerInjectionPoint(7);
    },

    set g(a9) {
FuzzerInjectionPoint(9);
    },

};