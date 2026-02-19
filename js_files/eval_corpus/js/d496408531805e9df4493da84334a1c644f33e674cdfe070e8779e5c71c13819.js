
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
F0.collation = F0;
FuzzerInjectionPoint(5);
const v10 = {

    ["buffer"](a8) {
FuzzerInjectionPoint(7);
        a8.localeCompare(F0, F0, F0);
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
try { v10.buffer("buffer"); } catch (e) {}