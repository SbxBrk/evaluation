
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return `source${-4294967296}isExtensible`;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F3.toString = f0;
FuzzerInjectionPoint(8);
F3.collation = F3;
FuzzerInjectionPoint(9);
const v13 = {

    ["buffer"](a11) {
FuzzerInjectionPoint(11);
        a11.localeCompare(F3, F3, F3);
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
try { v13.buffer("buffer"); } catch (e) {}