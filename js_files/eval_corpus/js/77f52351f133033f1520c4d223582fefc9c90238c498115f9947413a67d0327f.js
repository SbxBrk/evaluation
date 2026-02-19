
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [[16]];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    a4 ?? a4;
FuzzerInjectionPoint(4);
    class C8 {

    }
FuzzerInjectionPoint(6);
    new BigUint64Array();
FuzzerInjectionPoint(7);
    new BigInt64Array();
FuzzerInjectionPoint(8);
    const v15 = new Int16Array();
FuzzerInjectionPoint(9);
    Math.log10(Math);
FuzzerInjectionPoint(10);
    const v17 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(11);
    try { v17.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v19 = [-1000000.0];
FuzzerInjectionPoint(13);
    function f20(a21, a22, a23) {
FuzzerInjectionPoint(14);
        a23 ?? a23;
FuzzerInjectionPoint(15);
        const v25 = a21.caller;
FuzzerInjectionPoint(16);
        v25 ?? v25;
FuzzerInjectionPoint(17);
        a21.g = v25;
FuzzerInjectionPoint(18);
        Int32Array.a = Int32Array;
FuzzerInjectionPoint(19);
        const v30 = new Int32Array();
FuzzerInjectionPoint(20);
        try { v30.entries(); } catch (e) {}
FuzzerInjectionPoint(21);
        function f32(a33, a34, a35) {
FuzzerInjectionPoint(22);
            -a33;
FuzzerInjectionPoint(23);
            const v40 = {

                [a33](a38, a39) {
FuzzerInjectionPoint(25);
                },

                f: a34,

                [4]: "ubgg",

                d: a35,

                ...v30,

            };
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
        f32();
FuzzerInjectionPoint(33);
        try { v2.every(); } catch (e) {}
FuzzerInjectionPoint(34);
        v15.byteLength;
FuzzerInjectionPoint(35);
        try { C8["sort"](); } catch (e) {}
FuzzerInjectionPoint(36);
        new Float64Array(1034);
FuzzerInjectionPoint(37);
        new Uint16Array(369);
FuzzerInjectionPoint(38);
        new BigUint64Array();
FuzzerInjectionPoint(39);
        const v54 = { h: v19 };
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    f20("ubgg");
FuzzerInjectionPoint(42);
    f20(v17);
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f3();
FuzzerInjectionPoint(45);
f3();
FuzzerInjectionPoint(46);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(47);
f3();