
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C5 extends Uint8ClampedArray {

        constructor(a7, a8) {
FuzzerInjectionPoint(4);
            super();
FuzzerInjectionPoint(5);
            super[this] = this.byteOffset;
FuzzerInjectionPoint(6);
            super.byteLength;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    new C5();
FuzzerInjectionPoint(10);
    return Uint8ClampedArray;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = f0();
FuzzerInjectionPoint(13);
f0(v12, v12, v12);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();