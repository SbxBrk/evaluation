
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return "search";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C2.toString = f3;
FuzzerInjectionPoint(7);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F6.ignorePunctuation = -7239n;
FuzzerInjectionPoint(11);
F6.usage = C2;
FuzzerInjectionPoint(12);
const v16 = {

    ["buffer"](a14) {
FuzzerInjectionPoint(14);
        a14.localeCompare(F6, F6, F6);
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
v16.buffer("buffer");