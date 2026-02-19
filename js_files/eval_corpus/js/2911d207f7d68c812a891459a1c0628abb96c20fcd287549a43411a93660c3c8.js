
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.765812016288919,-1.3825002588710014e+308,-858175.4673273436,-675567.2068995519,-4.0,0.0];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
let v2 = "getOwnPropertyDescriptor";
FuzzerInjectionPoint(5);
const v5 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    if (a10) {
FuzzerInjectionPoint(8);
        const v15 = -14 >>> C1;
FuzzerInjectionPoint(9);
        Math.abs(Float64Array);
FuzzerInjectionPoint(10);
        const v17 = 0 >>> v15;
FuzzerInjectionPoint(11);
        v17 || v17;
FuzzerInjectionPoint(12);
    } else {
FuzzerInjectionPoint(13);
        v2 = v0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v19 = new Set(v5);
FuzzerInjectionPoint(16);
    function f20(a21, a22, a23, a24) {
FuzzerInjectionPoint(17);
        const v25 = { ...v19 };
FuzzerInjectionPoint(18);
        return f20;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return v5;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f7(f7(v5, v5, -4), f7, 268435456);
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(24);
f7();