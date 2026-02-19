
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v5 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(5);
        v5.h = BigUint64Array;
FuzzerInjectionPoint(6);
        const v6 = /[\111]/dsiy;
FuzzerInjectionPoint(7);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
            const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(9);
            v11[1] = v6;
FuzzerInjectionPoint(10);
            return v11.pop();
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f7(v5, v6);
FuzzerInjectionPoint(13);
        function f14() {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v2.at(...v2, ...v2, ...v2, ...v2, v2, ...v2);
FuzzerInjectionPoint(17);
    function f16(a17, a18, a19) {
FuzzerInjectionPoint(18);
        v2 instanceof Int8Array;
FuzzerInjectionPoint(19);
        return Int8Array;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return v2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(26);
f1();
FuzzerInjectionPoint(27);