
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Uint8Array(2246);
FuzzerInjectionPoint(4);
for (const v4 of v3) {
FuzzerInjectionPoint(5);
    C0.b |= v4;
FuzzerInjectionPoint(6);
    typeof v4 === "object";
FuzzerInjectionPoint(7);
}