
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
            this.c = arguments;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        new F8();
FuzzerInjectionPoint(8);
        new F8();
FuzzerInjectionPoint(9);
        new F8();
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
new C3();