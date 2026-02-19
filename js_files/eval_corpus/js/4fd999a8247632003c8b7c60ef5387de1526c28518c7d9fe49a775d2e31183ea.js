
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    set b(a1) {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
const v4 = {

    n() {
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
function F5() {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    this.b = 268435456;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C8 extends F5 {

}
FuzzerInjectionPoint(16);
const v9 = new C8();
FuzzerInjectionPoint(17);
JSON.toJSON = v9;
FuzzerInjectionPoint(18);
JSON.parse(JSON.stringify(JSON));