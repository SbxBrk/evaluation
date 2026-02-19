
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    set d(a2) {
FuzzerInjectionPoint(3);
    },

    f: Set,

};
FuzzerInjectionPoint(6);
let v4 = "fill";
FuzzerInjectionPoint(7);
for (const v5 in v3) {
FuzzerInjectionPoint(8);
    for (let v6 = 0; v6 < 25; v6++) {
FuzzerInjectionPoint(9);
        v4 += v5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
F7.collation = v4;
FuzzerInjectionPoint(16);
const v17 = {

    ["buffer"](a15) {
FuzzerInjectionPoint(18);
        a15.localeCompare(F7, F7, F7);
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
try { v17.buffer("buffer"); } catch (e) {}