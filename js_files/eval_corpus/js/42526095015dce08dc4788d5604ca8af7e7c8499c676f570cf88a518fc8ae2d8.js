
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        function f7(a8, a9) {
FuzzerInjectionPoint(4);
            a8.b = 0.0 << a8;
FuzzerInjectionPoint(5);
            return a8;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        new Promise(f7);
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            f7(a6, a4);
FuzzerInjectionPoint(10);
        } catch(e14) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
class C15 extends C1 {

}
FuzzerInjectionPoint(16);
new C15();
FuzzerInjectionPoint(17);
new C15();