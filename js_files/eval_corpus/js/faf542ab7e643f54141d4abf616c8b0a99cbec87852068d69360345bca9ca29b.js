
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return -49430;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int8Array.toString = f2;
FuzzerInjectionPoint(5);
let v5 = "fill";
FuzzerInjectionPoint(6);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
    v5 += Int8Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
F7.collation = v5;
FuzzerInjectionPoint(13);
const v17 = {

    ["buffer"](a15) {
FuzzerInjectionPoint(15);
        a15.localeCompare(F7, F7, F7);
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
v17.buffer("buffer");