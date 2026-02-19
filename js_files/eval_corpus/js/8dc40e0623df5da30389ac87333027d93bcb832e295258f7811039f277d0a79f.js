
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { 2117788470: 6.483025321840426 };
FuzzerInjectionPoint(3);
    return 6.483025321840426;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = f0();
FuzzerInjectionPoint(6);
class C4 {

    static {
FuzzerInjectionPoint(8);
        super.e = v3;
FuzzerInjectionPoint(9);
        super[this] = f0;
FuzzerInjectionPoint(10);
    }

}