
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    C3.d = BigUint64Array;
FuzzerInjectionPoint(5);
    C3.d = C3;
FuzzerInjectionPoint(6);
    function f4(a5, a6) {
FuzzerInjectionPoint(7);
        for (let i8 = 0;

            (() => {
FuzzerInjectionPoint(9);
                class C10 extends Uint16Array {

                }
FuzzerInjectionPoint(11);
                return i8 < 4;
FuzzerInjectionPoint(12);
            })();

            (() => {
FuzzerInjectionPoint(14);
                function f14() {
FuzzerInjectionPoint(15);
                    return f14;
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
                const v15 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(18);
                [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(19);
                function f17(a18, a19, a20) {
FuzzerInjectionPoint(20);
                    const v21 = { ...v15 };
FuzzerInjectionPoint(21);
                    return f17;
FuzzerInjectionPoint(22);
                }
FuzzerInjectionPoint(23);
                i8++;
FuzzerInjectionPoint(24);
            })()) {
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f4();
FuzzerInjectionPoint(28);
    return f4();
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f1(f1(f1));
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(32);
f1();