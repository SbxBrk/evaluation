
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    static {
FuzzerInjectionPoint(5);
        function f3(a4) {
FuzzerInjectionPoint(6);
            const v6 = arguments.constructor;
FuzzerInjectionPoint(7);
            const v7 = v6.preventExtensions(arguments);
FuzzerInjectionPoint(8);
            v6.seal(arguments);
FuzzerInjectionPoint(9);
            return v7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f3(this);
FuzzerInjectionPoint(12);
    }

}