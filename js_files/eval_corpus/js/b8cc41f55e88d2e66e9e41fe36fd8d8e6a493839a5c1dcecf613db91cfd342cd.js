
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static 0;

    static #o(a5) {
FuzzerInjectionPoint(4);
        ({}).#o();
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v14 = new C3();
FuzzerInjectionPoint(8);
for (const v17 in v14.constructor) {
FuzzerInjectionPoint(9);
}