
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = ("p").localeCompare(4294967295);
FuzzerInjectionPoint(5);
const v6 = Array(43280);
FuzzerInjectionPoint(6);
const v14 = {

    256: f0,

    __proto__: v6,

    [19684](a10, a11) {
FuzzerInjectionPoint(10);
    },

    8: -21048,

    [v4](a13) {
FuzzerInjectionPoint(13);
    },

    264253359: f0,

};
FuzzerInjectionPoint(16);
v14[18026] = f0;
FuzzerInjectionPoint(17);
v14.unshift(Array);