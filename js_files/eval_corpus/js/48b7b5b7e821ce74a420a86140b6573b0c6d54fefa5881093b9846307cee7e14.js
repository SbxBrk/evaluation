
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [394871.18181044445,1.7976931348623157e+308,-2.2250738585072014e-308,0.08811347659063196,2.4839815500170577,1000000000.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    class C4 {

        constructor(a6, a7) {
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
                super.p();
FuzzerInjectionPoint(7);
            } catch(e9) {
FuzzerInjectionPoint(8);
                e9.stack;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    new C4(f1, f1);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(15);
Math.sin(v0);