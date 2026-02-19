
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends Uint8ClampedArray {

        constructor(a4, a5) {
FuzzerInjectionPoint(4);
            super();
FuzzerInjectionPoint(5);
            function f6() {
FuzzerInjectionPoint(6);
                [536870912,4];
FuzzerInjectionPoint(7);
                Math.log2(a4);
FuzzerInjectionPoint(8);
                return this;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(11);
            f6();
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    new C2();
FuzzerInjectionPoint(15);
    const v12 = `
FuzzerInjectionPoint(16);
        function f13(a14, a15) {
FuzzerInjectionPoint(17);
            return Uint8ClampedArray;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    `;
FuzzerInjectionPoint(20);
    eval(v12);
FuzzerInjectionPoint(21);
    return Uint8ClampedArray;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();