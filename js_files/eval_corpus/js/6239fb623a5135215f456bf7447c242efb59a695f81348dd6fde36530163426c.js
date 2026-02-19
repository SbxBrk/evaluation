
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 ?? a1;
FuzzerInjectionPoint(3);
    class C5 {

    }
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = new C5(); } catch (e) {}
FuzzerInjectionPoint(7);
    const v7 = v6?.constructor;
FuzzerInjectionPoint(8);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(9);
    let v10 = Math.abs(f0);
FuzzerInjectionPoint(10);
    const v11 = v10--;
FuzzerInjectionPoint(11);
    const v12 = Math.log10();
FuzzerInjectionPoint(12);
    const v13 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(13);
    try { v13.flat(v10); } catch (e) {}
FuzzerInjectionPoint(14);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(15);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(16);
            return a21(a20, v12);
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        return v4;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v24 = f15();
FuzzerInjectionPoint(21);
    v24 ?? v24;
FuzzerInjectionPoint(22);
    return v11;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v26 = f0();
FuzzerInjectionPoint(25);
const v27 = f0();
FuzzerInjectionPoint(26);
const v28 = f0(v26, v27, v26);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0(v27, v28, v27);