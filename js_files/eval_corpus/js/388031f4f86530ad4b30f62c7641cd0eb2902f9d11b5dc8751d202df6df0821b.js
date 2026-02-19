
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

    m(a7) {
FuzzerInjectionPoint(3);
        function f8(a9, a10) {
FuzzerInjectionPoint(4);
            f8(delete a10[10]);
FuzzerInjectionPoint(5);
            return a7;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}