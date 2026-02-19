
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = new F1();
FuzzerInjectionPoint(6);
v6.a = v6;
FuzzerInjectionPoint(7);
d8.serializer.serialize(v6, -65536);
FuzzerInjectionPoint(8);