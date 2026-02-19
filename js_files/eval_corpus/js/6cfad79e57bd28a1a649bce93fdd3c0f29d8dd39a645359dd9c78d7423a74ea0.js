
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array();
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    let v9;
FuzzerInjectionPoint(4);
    try { v9 = Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(5);
    const t4 = "257";
FuzzerInjectionPoint(6);
    delete t4[v9];
FuzzerInjectionPoint(7);
    const v13 = 686780580 | v3;
FuzzerInjectionPoint(8);
    (1024 | v3) >>> v13;
FuzzerInjectionPoint(9);
    -1000000000000.0 / v13;
FuzzerInjectionPoint(10);
    const v17 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(11);
    v17.g = a8;
FuzzerInjectionPoint(12);
    const v18 = [-1000000.0];
FuzzerInjectionPoint(13);
    function f19(a20, a21, a22) {
FuzzerInjectionPoint(14);
        a20.g = a6;
FuzzerInjectionPoint(15);
        a20.g = a20;
FuzzerInjectionPoint(16);
        const v24 = new Int32Array();
FuzzerInjectionPoint(17);
        function f25(a26, a27, a28) {
FuzzerInjectionPoint(18);
            const v29 = { ...v24 };
FuzzerInjectionPoint(19);
            return Int32Array;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f25(Uint8Array, a22, Uint8Array);
FuzzerInjectionPoint(22);
        const v31 = { h: v18 };
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f19(f19);
FuzzerInjectionPoint(25);
    f19(v17);
FuzzerInjectionPoint(26);
    return a6;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f5();
FuzzerInjectionPoint(29);
f5();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(31);
f5(Uint32Array, Uint8Array, 1024);
FuzzerInjectionPoint(32);