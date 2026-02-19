
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [103381.42790501681,544.4174032405106,655.9290303272815];
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    v2[a4];
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3("-256");
FuzzerInjectionPoint(7);
f3("956225906");
FuzzerInjectionPoint(8);