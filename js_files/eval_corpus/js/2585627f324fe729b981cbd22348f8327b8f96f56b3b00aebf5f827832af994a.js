
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(3);
    const v5 = [-1000000.0];
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        const v10 = a7 & a7;
FuzzerInjectionPoint(6);
        const v11 = a8 / a8;
FuzzerInjectionPoint(7);
        const v12 = a7.caller;
FuzzerInjectionPoint(8);
        a7.g = a7;
FuzzerInjectionPoint(9);
        const v14 = new Int32Array(v10, a3, v12);
FuzzerInjectionPoint(10);
        function f15(a16, a17, a18) {
FuzzerInjectionPoint(11);
            const v19 = { ...v14 };
FuzzerInjectionPoint(12);
            return f0;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f15();
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(16);
        const v21 = {};
FuzzerInjectionPoint(17);
        return v11;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    try { f6(); } catch (e) {}
FuzzerInjectionPoint(20);
    f6(v4, v5);
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v24 = f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0(f0, v24, v24);
FuzzerInjectionPoint(27);