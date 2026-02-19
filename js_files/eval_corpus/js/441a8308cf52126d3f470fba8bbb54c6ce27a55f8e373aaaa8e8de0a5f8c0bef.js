
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    n() {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
function F2() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    this.b = 268435456;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C5 extends F2 {

}
FuzzerInjectionPoint(12);
const v6 = new C5();
FuzzerInjectionPoint(13);
JSON.toJSON = v6;
FuzzerInjectionPoint(14);
JSON.parse(JSON.stringify(JSON));