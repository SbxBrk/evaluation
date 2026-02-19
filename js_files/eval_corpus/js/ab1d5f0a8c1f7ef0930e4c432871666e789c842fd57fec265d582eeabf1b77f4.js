
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "e";
FuzzerInjectionPoint(2);
class C4 extends Uint8ClampedArray {

    constructor(a6, a7) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        function f8() {
FuzzerInjectionPoint(6);
            v1 = "o";
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(9);
        f8();
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C4();
FuzzerInjectionPoint(13);
new C4();