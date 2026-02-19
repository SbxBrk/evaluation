
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2 >>= 13;
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        const v10 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(5);
        const v11 = {};
FuzzerInjectionPoint(6);
        function f12(a13, a14, a15) {
FuzzerInjectionPoint(7);
            a13.g = Uint8Array;
FuzzerInjectionPoint(8);
            return a8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f12.g = Uint8Array;
FuzzerInjectionPoint(11);
        const v16 = {};
FuzzerInjectionPoint(12);
        const v17 = {};
FuzzerInjectionPoint(13);
        f12(v10);
FuzzerInjectionPoint(14);
        return v10;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f6();
FuzzerInjectionPoint(17);
    f6();
FuzzerInjectionPoint(18);
    let v23 = 4096 & a2;
FuzzerInjectionPoint(19);
    v23++;
FuzzerInjectionPoint(20);
    [-2092158254];
FuzzerInjectionPoint(21);
    const v27 = (4.0 / v23) << a2;
FuzzerInjectionPoint(22);
    Array(255);
FuzzerInjectionPoint(23);
    const t22 = 13;
FuzzerInjectionPoint(24);
    t22.b = v27;
FuzzerInjectionPoint(25);
    return v23;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v31 = f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(30);
f1(13, 13, v31);
FuzzerInjectionPoint(31);