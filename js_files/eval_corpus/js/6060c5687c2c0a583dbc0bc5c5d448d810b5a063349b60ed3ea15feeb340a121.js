
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Uint8ClampedArray[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(8);
class C9 extends Uint8ClampedArray {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        function f13() {
FuzzerInjectionPoint(12);
            try {
FuzzerInjectionPoint(13);
                Float64Array >> 6;
FuzzerInjectionPoint(14);
                C9 << C9;
FuzzerInjectionPoint(15);
            } catch(e16) {
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            return this;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        %OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(20);
        f13();
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C9(Float64Array, f0);
FuzzerInjectionPoint(24);
new C9();