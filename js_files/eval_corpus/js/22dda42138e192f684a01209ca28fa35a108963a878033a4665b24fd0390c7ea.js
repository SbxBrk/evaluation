
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new Int16Array(v0);
FuzzerInjectionPoint(4);
    [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        function f12(a13, a14, a15) {
FuzzerInjectionPoint(7);
            function F16(a18, a19) {
FuzzerInjectionPoint(8);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
                const v20 = [27100,3260,5];
FuzzerInjectionPoint(10);
                function f21() {
FuzzerInjectionPoint(11);
                    v20 > Int16Array;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            new F16();
FuzzerInjectionPoint(15);
            new F16();
FuzzerInjectionPoint(16);
            return {};
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f12(a10, Int16Array, v0);
FuzzerInjectionPoint(19);
        v0.every(f12);
FuzzerInjectionPoint(20);
        return f1;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f8();
FuzzerInjectionPoint(23);
    for (const v29 of v6) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return f8;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v30 = f1(v0, f1, f1);
FuzzerInjectionPoint(28);
f1(v30, v30, f1);
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();
FuzzerInjectionPoint(31);