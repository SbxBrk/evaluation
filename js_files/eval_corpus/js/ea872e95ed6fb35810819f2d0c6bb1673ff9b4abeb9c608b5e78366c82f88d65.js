
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array("4W", Uint8Array, "4W");
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    try { a6.reduce(445329.5481988576); } catch (e) {}
FuzzerInjectionPoint(4);
    try { v3(); } catch (e) {}
FuzzerInjectionPoint(5);
    class C11 {

    }
FuzzerInjectionPoint(7);
    Math.tan();
FuzzerInjectionPoint(8);
    const v14 = Math.log10();
FuzzerInjectionPoint(9);
    const v15 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(10);
    v15.caller = "4W";
FuzzerInjectionPoint(11);
    const v16 = [-1000000.0];
FuzzerInjectionPoint(12);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(13);
        a18.caller = v14;
FuzzerInjectionPoint(14);
        const v21 = a20 & a20;
FuzzerInjectionPoint(15);
        const v22 = v21 / v21;
FuzzerInjectionPoint(16);
        const v23 = { h: v16 };
FuzzerInjectionPoint(17);
        return v22;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f17(f17, C11, v14);
FuzzerInjectionPoint(20);
    f17(v15);
FuzzerInjectionPoint(21);
    return f5;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f5(v3);
FuzzerInjectionPoint(24);
f5(Float32Array);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(26);
f5();