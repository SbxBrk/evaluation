
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    set d(a3) {
FuzzerInjectionPoint(3);
    },

    f: Uint16Array,

};
FuzzerInjectionPoint(6);
let v5 = "fill";
FuzzerInjectionPoint(7);
for (const v6 in v4) {
FuzzerInjectionPoint(8);
    for (let v7 = 0; v7 < 25; v7++) {
FuzzerInjectionPoint(9);
        v5 += Int8Array;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
F8.collation = v5;
FuzzerInjectionPoint(16);
const v18 = {

    ["buffer"](a16) {
FuzzerInjectionPoint(18);
        a16.localeCompare(F8, F8, F8);
FuzzerInjectionPoint(19);
    },

};
FuzzerInjectionPoint(21);
try { v18.buffer("buffer"); } catch (e) {}