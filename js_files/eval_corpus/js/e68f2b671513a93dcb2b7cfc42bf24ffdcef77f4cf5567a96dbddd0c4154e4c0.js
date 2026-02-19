
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
class C4 extends Uint8ClampedArray {

    constructor(a6, a7) {
FuzzerInjectionPoint(4);
        super();
FuzzerInjectionPoint(5);
        %OptimizeMaglevOnNextCall(C4);
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            return f8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v9 = f8();
FuzzerInjectionPoint(10);
        const v10 = [-660.4184424153946,8.642340678821484e+307,944657.30678522];
FuzzerInjectionPoint(11);
        function f11() {
FuzzerInjectionPoint(12);
            typeof v9;
FuzzerInjectionPoint(13);
            a6[Uint8ClampedArray] |= 10;
FuzzerInjectionPoint(14);
            a7 << f11;
FuzzerInjectionPoint(15);
            return v10 < f11;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C4();
FuzzerInjectionPoint(20);
new C4();
FuzzerInjectionPoint(21);
new C4(10, 10);