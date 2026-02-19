
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;
FuzzerInjectionPoint(2);
try { v2 = BigInt64Array.reduce(); } catch (e) {}
FuzzerInjectionPoint(3);
let v3 = 256;
FuzzerInjectionPoint(4);
const v4 = v3--;
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    a6 ?? a6;
FuzzerInjectionPoint(7);
    a7 ?? a7;
FuzzerInjectionPoint(8);
    a8 ?? a8;
FuzzerInjectionPoint(9);
    a7 ?? a7;
FuzzerInjectionPoint(10);
    Math.log10(Math);
FuzzerInjectionPoint(11);
    const v15 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(12);
    try { v15.flat(a7); } catch (e) {}
FuzzerInjectionPoint(13);
    ~v15[4];
FuzzerInjectionPoint(14);
    try { v15.reduceRight(v3); } catch (e) {}
FuzzerInjectionPoint(15);
    const v22 = new Int32Array(a7, v3);
FuzzerInjectionPoint(16);
    const v23 = v22.entries();
FuzzerInjectionPoint(17);
    try { v23.reduce(v2); } catch (e) {}
FuzzerInjectionPoint(18);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(19);
        a27 ?? a27;
FuzzerInjectionPoint(20);
        a27 ?? a27;
FuzzerInjectionPoint(21);
        a28 ?? a28;
FuzzerInjectionPoint(22);
        -a26;
FuzzerInjectionPoint(23);
        return v22;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    const v33 = f25?.apply;
FuzzerInjectionPoint(26);
    try { v33(3509); } catch (e) {}
FuzzerInjectionPoint(27);
    f25.caller = f25;
FuzzerInjectionPoint(28);
    const v35 = f25(4);
FuzzerInjectionPoint(29);
    let v36;
FuzzerInjectionPoint(30);
    try { v36 = v35.entries(); } catch (e) {}
FuzzerInjectionPoint(31);
    try { v36.reduce(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(32);
    return 3509;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f5(v2, f5, BigInt64Array);
FuzzerInjectionPoint(35);
f5();
FuzzerInjectionPoint(36);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(37);
f5(BigInt64Array, f5, v4);
FuzzerInjectionPoint(38);