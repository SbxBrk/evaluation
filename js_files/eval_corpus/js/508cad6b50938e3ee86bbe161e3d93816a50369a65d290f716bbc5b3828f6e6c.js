
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    10: 1.7976931348623157e+308,

    [-1e-15](a3, a4) {
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
function F6() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C8 extends F6 {

}
FuzzerInjectionPoint(11);
const v9 = new C8();
FuzzerInjectionPoint(12);
JSON.toJSON = v9;
FuzzerInjectionPoint(13);
JSON.parse(JSON.stringify(JSON));