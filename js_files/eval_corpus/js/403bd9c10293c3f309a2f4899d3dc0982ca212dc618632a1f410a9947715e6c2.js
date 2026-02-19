
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
class C4 extends C2 {

    constructor(a6, a7) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                0.4834352848245377 >= this;
FuzzerInjectionPoint(9);
                Array.prototype = Int32Array;
FuzzerInjectionPoint(10);
            } catch(e10) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return f8;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(15);
        f8();
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v12 = new C4();
FuzzerInjectionPoint(19);
new C4(v12, v12);