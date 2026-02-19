
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(113);
FuzzerInjectionPoint(2);
class C3 {

    [v2];

}
FuzzerInjectionPoint(5);
const v4 = new C3();
FuzzerInjectionPoint(6);
d8.serializer.serialize(v4);