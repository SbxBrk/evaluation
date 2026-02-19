
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [16];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a3 ?? a3;
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
    a3 ?? a3;
FuzzerInjectionPoint(6);
    class C9 {

    }
FuzzerInjectionPoint(8);
    Math.LN10 = Math;
FuzzerInjectionPoint(9);
    new BigUint64Array();
FuzzerInjectionPoint(10);
    new BigInt64Array();
FuzzerInjectionPoint(11);
    const v16 = new Int16Array();
FuzzerInjectionPoint(12);
    Math.log10(Math);
FuzzerInjectionPoint(13);
    const v18 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(14);
    v18[0] = v18;
FuzzerInjectionPoint(15);
    try { v18.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v20 = [-1000000.0];
FuzzerInjectionPoint(17);
    v20[0] = v20;
FuzzerInjectionPoint(18);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(19);
        a24 ?? a24;
FuzzerInjectionPoint(20);
        a24 ?? a24;
FuzzerInjectionPoint(21);
        const v27 = a22.caller;
FuzzerInjectionPoint(22);
        v27 ?? v27;
FuzzerInjectionPoint(23);
        const v29 = v27 ?? v27;
FuzzerInjectionPoint(24);
        v29 ?? v29;
FuzzerInjectionPoint(25);
        a22.g = v27;
FuzzerInjectionPoint(26);
        Int32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(27);
        Int32Array.a = Int32Array;
FuzzerInjectionPoint(28);
        const v34 = new Int32Array();
FuzzerInjectionPoint(29);
        let v35;
FuzzerInjectionPoint(30);
        try { v35 = v34.entries(); } catch (e) {}
FuzzerInjectionPoint(31);
        try { v35.reduce(v1); } catch (e) {}
FuzzerInjectionPoint(32);
        function f37(a38, a39, a40) {
FuzzerInjectionPoint(33);
            a38 ?? a38;
FuzzerInjectionPoint(34);
            -a38;
FuzzerInjectionPoint(35);
            const v46 = {

                [a38](a44, a45) {
FuzzerInjectionPoint(37);
                },

                f: a39,

                [4]: "ubgg",

                d: a40,

                ...v34,

            };
FuzzerInjectionPoint(43);
            v46[4] = v46;
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
        f37.caller = f37;
FuzzerInjectionPoint(46);
        f37();
FuzzerInjectionPoint(47);
        try { v1.every(); } catch (e) {}
FuzzerInjectionPoint(48);
        v16.byteLength;
FuzzerInjectionPoint(49);
        try { C9["sort"](); } catch (e) {}
FuzzerInjectionPoint(50);
        const v54 = new Float64Array(1034);
FuzzerInjectionPoint(51);
        v54[225];
FuzzerInjectionPoint(52);
        new Uint16Array(369);
FuzzerInjectionPoint(53);
        new BigUint64Array();
FuzzerInjectionPoint(54);
        const v60 = { h: v20 };
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    f21.name;
FuzzerInjectionPoint(57);
    f21("ubgg");
FuzzerInjectionPoint(58);
    f21(v18);
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v64 = f2(f2, "ubgg", "ubgg");
FuzzerInjectionPoint(61);
f2();
FuzzerInjectionPoint(62);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(63);
f2("ubgg", v64, f2);