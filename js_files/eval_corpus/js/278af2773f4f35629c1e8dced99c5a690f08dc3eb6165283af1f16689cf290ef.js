
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [16];
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    class C6 {

    }
FuzzerInjectionPoint(7);
    const v8 = new Int16Array(v1);
FuzzerInjectionPoint(8);
    [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(9);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(11);
            function F18(a20, a21) {
FuzzerInjectionPoint(12);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
                const v22 = [27100,3260,5];
FuzzerInjectionPoint(14);
                function f23() {
FuzzerInjectionPoint(15);
                    return v22 == f23;
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            new F18();
FuzzerInjectionPoint(19);
            new F18();
FuzzerInjectionPoint(20);
            return {};
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        f14();
FuzzerInjectionPoint(23);
        v1.every(f14);
FuzzerInjectionPoint(24);
        return a11;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f10();
FuzzerInjectionPoint(27);
    for (const v31 of v8) {
FuzzerInjectionPoint(28);
        v31 + v31;
FuzzerInjectionPoint(29);
        C0[Symbol];
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    return C0;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f2(v1, C0, C0);
FuzzerInjectionPoint(34);
f2(v1, f2, f2);
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(36);
f2();