
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,3.1473004763460626,-1e-15,0.9985603238262396];
FuzzerInjectionPoint(2);
({}).constructor.freeze(v0);
FuzzerInjectionPoint(3);
class C4 {

    g = v0;

}
FuzzerInjectionPoint(6);
const v5 = new C4();
FuzzerInjectionPoint(7);
d8.serializer.serialize(v5);