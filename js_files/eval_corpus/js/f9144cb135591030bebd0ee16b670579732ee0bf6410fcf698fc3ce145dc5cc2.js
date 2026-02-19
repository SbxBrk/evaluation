
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
for (let v2 = 0; v2 < 32; v2++) {
FuzzerInjectionPoint(5);
    v1["p" + v2] = v2;
FuzzerInjectionPoint(6);
}