
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [C0];
FuzzerInjectionPoint(4);
v1.shift();
FuzzerInjectionPoint(5);
for (const v3 in v1) {
FuzzerInjectionPoint(6);
}