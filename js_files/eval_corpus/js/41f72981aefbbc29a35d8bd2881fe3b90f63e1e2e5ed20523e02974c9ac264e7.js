
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(2);
    const v14 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    const v21 = new Uint8Array(255);
FuzzerInjectionPoint(4);
    v21[160] = -1900691789;
FuzzerInjectionPoint(5);
    v14.caller;
FuzzerInjectionPoint(6);
    class C25 {

        static #e = Date;

        constructor(a27, a28) {
FuzzerInjectionPoint(9);
            class C29 {

            }
FuzzerInjectionPoint(11);
            const v34 = {

                m(a31, a32, a33) {
FuzzerInjectionPoint(13);
                    return a31;
FuzzerInjectionPoint(14);
                },

            };
FuzzerInjectionPoint(16);
        }

        p(a36, a37) {
FuzzerInjectionPoint(18);
            Date.#e;
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    const v39 = new C25(-1900691789, Uint8Array);
FuzzerInjectionPoint(22);
    return v39;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f10(Uint8Array, f10(), 9.14678643334652);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(26);
f10();