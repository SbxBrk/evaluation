
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(5);
        function f5() {
FuzzerInjectionPoint(6);
            return f5;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v6 = f5();
FuzzerInjectionPoint(9);
        const v7 = [-660.4184424153946,8.642340678821484e+307,944657.30678522];
FuzzerInjectionPoint(10);
        function f8() {
FuzzerInjectionPoint(11);
            const v9 = typeof v6;
FuzzerInjectionPoint(12);
            v7 < f8;
FuzzerInjectionPoint(13);
            return v9;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v11 = new C1(C1, Uint8ClampedArray);
FuzzerInjectionPoint(18);
const v12 = new C1();
FuzzerInjectionPoint(19);
new C1(v11, v12);