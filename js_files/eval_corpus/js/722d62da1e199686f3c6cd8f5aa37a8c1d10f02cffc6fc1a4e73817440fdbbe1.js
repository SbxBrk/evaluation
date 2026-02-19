
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    let v6;
FuzzerInjectionPoint(4);
    try { v6 = v1(); } catch (e) {}
FuzzerInjectionPoint(5);
    v6 ?? v6;
FuzzerInjectionPoint(6);
    const v8 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        a10.g = v6;
FuzzerInjectionPoint(9);
        a10.g = a10;
FuzzerInjectionPoint(10);
        const v14 = new Int32Array();
FuzzerInjectionPoint(11);
        function f15(a16, a17, a18) {
FuzzerInjectionPoint(12);
            const v19 = { ...v14 };
FuzzerInjectionPoint(13);
            return a16;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f15();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v21 = f9(f9);
FuzzerInjectionPoint(18);
    f9(v8);
FuzzerInjectionPoint(19);
    return v21;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
const v24 = f2();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(24);
f2(v24, f2, f2);
FuzzerInjectionPoint(25);