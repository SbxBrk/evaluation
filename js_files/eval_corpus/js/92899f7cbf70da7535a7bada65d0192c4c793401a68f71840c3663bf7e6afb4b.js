
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a3 ?? a3;
FuzzerInjectionPoint(3);
    const v6 = Float32Array.constructor;
FuzzerInjectionPoint(4);
    v6();
FuzzerInjectionPoint(5);
    class C8 {

    }
FuzzerInjectionPoint(7);
    const v9 = a1 ?? a1;
FuzzerInjectionPoint(8);
    v9 ?? v9;
FuzzerInjectionPoint(9);
    const v11 = a3 ?? a3;
FuzzerInjectionPoint(10);
    const v12 = v11 ?? v11;
FuzzerInjectionPoint(11);
    Math.LN2 = Math;
FuzzerInjectionPoint(12);
    Math.log10(Math);
FuzzerInjectionPoint(13);
    const v15 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(14);
    let v16;
FuzzerInjectionPoint(15);
    try { v16 = v15.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(16);
    v16 ?? v16;
FuzzerInjectionPoint(17);
    v16 ?? v16;
FuzzerInjectionPoint(18);
    Int32Array.name = Int32Array;
FuzzerInjectionPoint(19);
    const v21 = new Int32Array(v12, v6, v9);
FuzzerInjectionPoint(20);
    v21.entries();
FuzzerInjectionPoint(21);
    function f23(a24, a25, a26) {
FuzzerInjectionPoint(22);
        a24 - a24;
FuzzerInjectionPoint(23);
        const v28 = a25 ?? a25;
FuzzerInjectionPoint(24);
        const v29 = v28 ?? v28;
FuzzerInjectionPoint(25);
        const v32 = new Float64Array(257);
FuzzerInjectionPoint(26);
        v32.g = v32;
FuzzerInjectionPoint(27);
        function f33(a34, a35) {
FuzzerInjectionPoint(28);
            return v29;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        v32[Symbol] = f33;
FuzzerInjectionPoint(31);
        a26 ?? a26;
FuzzerInjectionPoint(32);
        a26 ?? a26;
FuzzerInjectionPoint(33);
        -a24;
FuzzerInjectionPoint(34);
        return v21;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    const v40 = f23(4);
FuzzerInjectionPoint(37);
    try { v40.entries(); } catch (e) {}
FuzzerInjectionPoint(38);
    %OptimizeFunctionOnNextCall(f23);
FuzzerInjectionPoint(39);
    return Float32Array;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v42 = f0();
FuzzerInjectionPoint(42);
f0();
FuzzerInjectionPoint(43);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(44);
f0(f0, v42, v42);