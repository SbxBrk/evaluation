
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2(a3) {
FuzzerInjectionPoint(4);
            return arguments.constructor.seal(arguments)[0];
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f2(C0);
FuzzerInjectionPoint(7);
    }

}