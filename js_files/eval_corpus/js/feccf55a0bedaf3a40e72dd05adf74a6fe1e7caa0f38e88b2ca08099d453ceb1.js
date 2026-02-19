
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    a6 ?? a6;
FuzzerInjectionPoint(3);
    a6 ?? a6;
FuzzerInjectionPoint(4);
    class C9 {

    }
FuzzerInjectionPoint(6);
    let v10;
FuzzerInjectionPoint(7);
    try { v10 = new C9(); } catch (e) {}
FuzzerInjectionPoint(8);
    const t7 = v10.constructor;
FuzzerInjectionPoint(9);
    new t7();
FuzzerInjectionPoint(10);
    const t9 = v10.constructor;
FuzzerInjectionPoint(11);
    new t9();
FuzzerInjectionPoint(12);
    Math.abs(256);
FuzzerInjectionPoint(13);
    const v17 = Math.log10(Math);
FuzzerInjectionPoint(14);
    const v18 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(15);
    const v19 = [-1000000.0];
FuzzerInjectionPoint(16);
    const v20 = v19.toString();
FuzzerInjectionPoint(17);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(18);
        a22 + a22;
FuzzerInjectionPoint(19);
        a23 & a23;
FuzzerInjectionPoint(20);
        a22 & a22;
FuzzerInjectionPoint(21);
        a23 / a23;
FuzzerInjectionPoint(22);
        let v29 = a23 ?? a23;
FuzzerInjectionPoint(23);
        v29--;
FuzzerInjectionPoint(24);
        a24 ?? a24;
FuzzerInjectionPoint(25);
        const v32 = a22.caller;
FuzzerInjectionPoint(26);
        v32 ?? v32;
FuzzerInjectionPoint(27);
        v32 ?? v32;
FuzzerInjectionPoint(28);
        a22.g = a22;
FuzzerInjectionPoint(29);
        let v35 = 85;
FuzzerInjectionPoint(30);
        v35--;
FuzzerInjectionPoint(31);
        Int32Array.d = Int32Array;
FuzzerInjectionPoint(32);
        const v40 = new Int32Array(4, a23, 4);
FuzzerInjectionPoint(33);
        function f41(a42, a43, a44) {
FuzzerInjectionPoint(34);
            a42 !== a42;
FuzzerInjectionPoint(35);
            a44++;
FuzzerInjectionPoint(36);
            let v47;
FuzzerInjectionPoint(37);
            try { v47 = a43(a42, v17, 6); } catch (e) {}
FuzzerInjectionPoint(38);
            v47 ?? v47;
FuzzerInjectionPoint(39);
            v47 ?? v47;
FuzzerInjectionPoint(40);
            const v53 = {

                [a42](a51, a52) {
FuzzerInjectionPoint(42);
                },

                f: a43,

                [4]: a44,

                __proto__: BigInt64Array,

                d: a44,

                ...v40,

            };
FuzzerInjectionPoint(49);
            v53[4] = v53;
FuzzerInjectionPoint(50);
            v53[4] = v53;
FuzzerInjectionPoint(51);
            return BigInt64Array;
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
        const v54 = f41(4, f41, v35);
FuzzerInjectionPoint(54);
        v54 ?? v54;
FuzzerInjectionPoint(55);
        %OptimizeFunctionOnNextCall(f41);
FuzzerInjectionPoint(56);
        return v40;
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    let v56;
FuzzerInjectionPoint(59);
    try { v56 = f21(v17, v17, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(60);
    v56 ?? v56;
FuzzerInjectionPoint(61);
    v56 ?? v56;
FuzzerInjectionPoint(62);
    const v59 = f21(f21);
FuzzerInjectionPoint(63);
    v59 ?? v59;
FuzzerInjectionPoint(64);
    f21(v18, v19);
FuzzerInjectionPoint(65);
    return v20;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f3(BigUint64Array, 6, 256);
FuzzerInjectionPoint(68);
f3();
FuzzerInjectionPoint(69);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(70);
f3(f3, 256, f3);