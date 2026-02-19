
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2, a3) {
FuzzerInjectionPoint(3);
        function f4() {
FuzzerInjectionPoint(4);
            const v6 = Symbol(C0);
FuzzerInjectionPoint(5);
            return v6 === v6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f4();
FuzzerInjectionPoint(8);
        f4();
FuzzerInjectionPoint(9);
        %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
        f4();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v11 = new C0();
FuzzerInjectionPoint(14);
v11.p();