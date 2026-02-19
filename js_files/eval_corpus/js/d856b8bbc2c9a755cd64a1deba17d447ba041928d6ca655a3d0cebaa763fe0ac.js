
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = null;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = new F1(null, F1, F1);
FuzzerInjectionPoint(6);
const v7 = { b: v6 };
FuzzerInjectionPoint(7);
d8.serializer.serialize(v7);
FuzzerInjectionPoint(8);