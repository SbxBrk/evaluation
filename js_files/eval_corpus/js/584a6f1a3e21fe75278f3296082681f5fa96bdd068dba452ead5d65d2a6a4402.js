
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

        static #c;

    }
FuzzerInjectionPoint(5);
    return C1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
constructor().encodeURI(f0);