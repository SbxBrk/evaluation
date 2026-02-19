
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array, Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = v1(a3); } catch (e) {}
FuzzerInjectionPoint(5);
    const v7 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        a9.g = v6;
FuzzerInjectionPoint(8);
        a9.g = a9;
FuzzerInjectionPoint(9);
        new Int32Array();
FuzzerInjectionPoint(10);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(11);
            const v19 = {

                get a() {
FuzzerInjectionPoint(13);
                },

            };
FuzzerInjectionPoint(15);
            return a16;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f14();
FuzzerInjectionPoint(18);
        return v1;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f8(f8);
FuzzerInjectionPoint(21);
    f8(v7);
FuzzerInjectionPoint(22);
    return v1;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v23 = f2();
FuzzerInjectionPoint(25);
f2();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(27);
f2(f2, Uint8Array, v23);