
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F1(F1, F1, C0, C0);
FuzzerInjectionPoint(7);
v7.ignorePunctuation = C0;
FuzzerInjectionPoint(8);
const v12 = {

    ["buffer"](a10) {
FuzzerInjectionPoint(10);
        a10.localeCompare(v7, v7, v7);
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
v12.buffer("buffer");