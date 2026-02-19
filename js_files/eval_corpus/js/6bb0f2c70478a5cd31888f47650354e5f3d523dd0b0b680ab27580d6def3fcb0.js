
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
const v5 = new Uint8ClampedArray(544);
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    const v7 = {};
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
[-937.4174705975261,-2.0,-597958.2053322031,-4.0];
FuzzerInjectionPoint(10);
new Uint8Array();
FuzzerInjectionPoint(11);
new Uint32Array(1073741824);
FuzzerInjectionPoint(12);
const v25 = {

    toString(a23, a24) {
FuzzerInjectionPoint(14);
    },

    ["d"]: "length",

    6: v5,

};