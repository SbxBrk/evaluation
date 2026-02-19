
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0;

        (() => {
FuzzerInjectionPoint(4);
            class C6 extends Uint16Array {

            }
FuzzerInjectionPoint(6);
            return i4 < 4;
FuzzerInjectionPoint(7);
        })();

        (() => {
FuzzerInjectionPoint(9);
            function f10() {
FuzzerInjectionPoint(10);
                return f10;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(13);
            const v12 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(14);
            function f13(a14, a15, a16) {
FuzzerInjectionPoint(15);
                const v17 = { ...v11, b: v12 };
FuzzerInjectionPoint(16);
                return f13;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            i4++;
FuzzerInjectionPoint(19);
        })()) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return a1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v20 = f0();
FuzzerInjectionPoint(24);
const v21 = f0();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0(v21, v20);