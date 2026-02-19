
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(1201);
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new F3(F3, Float64Array, F3);
FuzzerInjectionPoint(6);
v8.a = v2;
FuzzerInjectionPoint(7);
d8.serializer.serialize(v8);
FuzzerInjectionPoint(8);