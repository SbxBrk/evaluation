
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    [0.3387792781624194] = "-4";

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
JSON.toJSON = [[C2],v3];
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(JSON));