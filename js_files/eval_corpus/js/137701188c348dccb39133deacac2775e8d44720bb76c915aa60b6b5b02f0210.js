
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    try { new C4(); } catch (e) {}
FuzzerInjectionPoint(5);
    Math.abs(f0);
FuzzerInjectionPoint(6);
    const v8 = Math.log10(Math);
FuzzerInjectionPoint(7);
    const v9 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
    const v10 = [-1000000.0];
FuzzerInjectionPoint(9);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
        a12.caller;
FuzzerInjectionPoint(11);
        a12.g = a12;
FuzzerInjectionPoint(12);
        const v19 = new Int32Array();
FuzzerInjectionPoint(13);
        function f20(a21, a22, a23) {
FuzzerInjectionPoint(14);
            try { a22(a21, v8); } catch (e) {}
FuzzerInjectionPoint(15);
            const v28 = {

                [a21](a26, a27) {
FuzzerInjectionPoint(17);
                },

                [4]: a23,

                __proto__: BigInt64Array,

                ...v19,

            };
FuzzerInjectionPoint(22);
            return a13;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        f20(Int32Array, v10, 4);
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(26);
        return { h: v10 };
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    try { f11(); } catch (e) {}
FuzzerInjectionPoint(29);
    return f11(v9);
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v33 = f0();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(34);
f0(v33, f0, v33);