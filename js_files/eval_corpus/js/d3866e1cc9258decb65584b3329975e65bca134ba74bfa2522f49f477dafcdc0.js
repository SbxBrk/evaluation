
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static [9007199254740990];

}
FuzzerInjectionPoint(4);
const v2 = { ...C1 };