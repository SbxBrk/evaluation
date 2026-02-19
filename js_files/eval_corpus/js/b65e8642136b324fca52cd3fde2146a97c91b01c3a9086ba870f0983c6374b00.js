
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return "search";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C1.toString = f2;
FuzzerInjectionPoint(7);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    this.collation = C1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = new F5();
FuzzerInjectionPoint(12);
const v16 = {

    ["buffer"](a14) {
FuzzerInjectionPoint(14);
        a14.localeCompare(v11, v11, v11);
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
v16.buffer("buffer");