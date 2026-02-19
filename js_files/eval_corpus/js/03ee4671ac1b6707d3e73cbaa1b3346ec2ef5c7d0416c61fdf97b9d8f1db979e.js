
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    a4 ?? a4;
FuzzerInjectionPoint(6);
    a5 ?? a5;
FuzzerInjectionPoint(7);
    const v8 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(8);
    const v9 = [-1000000.0];
FuzzerInjectionPoint(9);
    try { v9.map(v1); } catch (e) {}
FuzzerInjectionPoint(10);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(11);
        const v15 = a12 & a12;
FuzzerInjectionPoint(12);
        const v16 = a13 / a13;
FuzzerInjectionPoint(13);
        const v17 = a12.caller;
FuzzerInjectionPoint(14);
        v17 ?? v17;
FuzzerInjectionPoint(15);
        a12.g = a12;
FuzzerInjectionPoint(16);
        const v20 = new Int32Array(v15, a5, v17);
FuzzerInjectionPoint(17);
        try { v20.filter(v16); } catch (e) {}
FuzzerInjectionPoint(18);
        function f22(a23, a24, a25) {
FuzzerInjectionPoint(19);
            return { ...v20 };
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f22();
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(23);
        function F28() {
FuzzerInjectionPoint(24);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        try { F28.__defineGetter__(); } catch (e) {}
FuzzerInjectionPoint(27);
        new Uint16Array(15);
FuzzerInjectionPoint(28);
        return v16;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f11.caller = f11;
FuzzerInjectionPoint(31);
    try { f11(); } catch (e) {}
FuzzerInjectionPoint(32);
    f11(v8, v9);
FuzzerInjectionPoint(33);
    return v1;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f2(C0, f2, f2);
FuzzerInjectionPoint(36);
f2();
FuzzerInjectionPoint(37);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(38);
f2(f2, f2, C0);