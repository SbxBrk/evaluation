
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static valueOf(a4, a5) {
FuzzerInjectionPoint(3);
        -586949.6198876442 >> "m";
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    this.collation = C2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = new F7(-586949.6198876442, F7, -586949.6198876442, C2);
FuzzerInjectionPoint(11);
const v18 = {

    ["buffer"](a16) {
FuzzerInjectionPoint(13);
        a16.localeCompare(v13, v13, v13);
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
try { v18.buffer("buffer"); } catch (e) {}