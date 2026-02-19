
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = {

    set d(a6) {
FuzzerInjectionPoint(3);
    },

    f: Set,

    maxByteLength: "fromEntries",

    e: 255,

    ..."fromEntries",

    h: "e",

    ["fromEntries"]: "AD3",

};
FuzzerInjectionPoint(11);
let v8 = "fill";
FuzzerInjectionPoint(12);
for (const v9 in v7) {
FuzzerInjectionPoint(13);
    for (let v10 = 0; v10 < 25; v10++) {
FuzzerInjectionPoint(14);
        v8 += v9;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
F11.collation = v8;
FuzzerInjectionPoint(21);
const v21 = {

    ["buffer"](a19) {
FuzzerInjectionPoint(23);
        a19.localeCompare(F11, F11, F11);
FuzzerInjectionPoint(24);
    },

};
FuzzerInjectionPoint(26);
try { v21.buffer("buffer"); } catch (e) {}