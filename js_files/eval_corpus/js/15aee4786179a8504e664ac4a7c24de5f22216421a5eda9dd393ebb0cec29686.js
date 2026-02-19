
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a3.f = a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1(v0);
FuzzerInjectionPoint(7);
const v10 = {

    get e() {
FuzzerInjectionPoint(9);
        return delete this.f;
FuzzerInjectionPoint(10);
    },

    ...v0,

};
FuzzerInjectionPoint(13);
d8.serializer.serialize(v10);