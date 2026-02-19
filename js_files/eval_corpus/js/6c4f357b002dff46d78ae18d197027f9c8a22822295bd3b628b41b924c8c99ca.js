
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v10 = {

    set e(a7) {
FuzzerInjectionPoint(6);
        super.e = F0;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v10.e = v10;
FuzzerInjectionPoint(10);
class C16 {

    static m(a18, a19) {
FuzzerInjectionPoint(12);
        super.o();
FuzzerInjectionPoint(13);
    }

}