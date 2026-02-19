
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    a5 ?? a5;
FuzzerInjectionPoint(4);
    a6 ?? a6;
FuzzerInjectionPoint(5);
    const v9 = a6 ?? a6;
FuzzerInjectionPoint(6);
    v9 ?? v9;
FuzzerInjectionPoint(7);
    let v11 = 268435456;
FuzzerInjectionPoint(8);
    v11--;
FuzzerInjectionPoint(9);
    v11 / v11;
FuzzerInjectionPoint(10);
    v11 >> v11;
FuzzerInjectionPoint(11);
    class C15 {

    }
FuzzerInjectionPoint(13);
    const v16 = C15.prototype;
FuzzerInjectionPoint(14);
    const v17 = v16?.__lookupGetter__;
FuzzerInjectionPoint(15);
    try { v17(); } catch (e) {}
FuzzerInjectionPoint(16);
    let v19;
FuzzerInjectionPoint(17);
    try { v19 = new C15(); } catch (e) {}
FuzzerInjectionPoint(18);
    const v20 = v19.constructor;
FuzzerInjectionPoint(19);
    new v20();
FuzzerInjectionPoint(20);
    let v22;
FuzzerInjectionPoint(21);
    try { v22 = new v20(Uint32Array, 6, v16, a5, v20); } catch (e) {}
FuzzerInjectionPoint(22);
    const v23 = v22?.constructor;
FuzzerInjectionPoint(23);
    try { v23(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v25 = v19?.constructor;
FuzzerInjectionPoint(25);
    try { v25(v25, 6, f3); } catch (e) {}
FuzzerInjectionPoint(26);
    const v28 = Math.log10(Math);
FuzzerInjectionPoint(27);
    const v29 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(28);
    const v30 = [-1000000.0];
FuzzerInjectionPoint(29);
    try { v30.toString(); } catch (e) {}
FuzzerInjectionPoint(30);
    let v32;
FuzzerInjectionPoint(31);
    try { v32 = v30.toString(); } catch (e) {}
FuzzerInjectionPoint(32);
    v32[3];
FuzzerInjectionPoint(33);
    function f34(a35, a36, a37) {
FuzzerInjectionPoint(34);
        const v38 = a35 >>> a35;
FuzzerInjectionPoint(35);
        a35 + a35;
FuzzerInjectionPoint(36);
        a36 & a36;
FuzzerInjectionPoint(37);
        a35 & a35;
FuzzerInjectionPoint(38);
        a36 / a36;
FuzzerInjectionPoint(39);
        let v43 = a36 ?? a36;
FuzzerInjectionPoint(40);
        v43--;
FuzzerInjectionPoint(41);
        const v45 = a37 ?? a37;
FuzzerInjectionPoint(42);
        try { v45(v45, v45, a6); } catch (e) {}
FuzzerInjectionPoint(43);
        const v47 = a35.caller;
FuzzerInjectionPoint(44);
        v47 ?? v47;
FuzzerInjectionPoint(45);
        const v49 = v47 ?? v47;
FuzzerInjectionPoint(46);
        a35.g = a35;
FuzzerInjectionPoint(47);
        let v50 = 85;
FuzzerInjectionPoint(48);
        v50--;
FuzzerInjectionPoint(49);
        Int32Array.d = Int32Array;
FuzzerInjectionPoint(50);
        const v55 = new Int32Array(4, 6);
FuzzerInjectionPoint(51);
        function f56(a57, a58, a59) {
FuzzerInjectionPoint(52);
            a57 ^ a57;
FuzzerInjectionPoint(53);
            a57 !== a57;
FuzzerInjectionPoint(54);
            a59++;
FuzzerInjectionPoint(55);
            a57 + a57;
FuzzerInjectionPoint(56);
            let v64;
FuzzerInjectionPoint(57);
            try { v64 = a58(a57, v28, 6); } catch (e) {}
FuzzerInjectionPoint(58);
            v64 ?? v64;
FuzzerInjectionPoint(59);
            const v66 = v64 ?? v64;
FuzzerInjectionPoint(60);
            v66 ?? v66;
FuzzerInjectionPoint(61);
            const v71 = {

                [a57](a69, a70) {
FuzzerInjectionPoint(63);
                },

                f: a58,

                [4]: a59,

                __proto__: BigInt64Array,

                d: a59,

                ...v55,

            };
FuzzerInjectionPoint(70);
            v71.d = v71;
FuzzerInjectionPoint(71);
            v71[4] = v71;
FuzzerInjectionPoint(72);
            return v38;
FuzzerInjectionPoint(73);
        }
FuzzerInjectionPoint(74);
        const v72 = f56(4, f56, v50);
FuzzerInjectionPoint(75);
        v72 ?? v72;
FuzzerInjectionPoint(76);
        v72 ?? v72;
FuzzerInjectionPoint(77);
        v72 ?? v72;
FuzzerInjectionPoint(78);
        %OptimizeFunctionOnNextCall(f56);
FuzzerInjectionPoint(79);
        const v77 = ({ h: v30 })?.__defineGetter__;
FuzzerInjectionPoint(80);
        let v78;
FuzzerInjectionPoint(81);
        try { v78 = new v77(v2, v49); } catch (e) {}
FuzzerInjectionPoint(82);
        v78 ?? v78;
FuzzerInjectionPoint(83);
        return v78;
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    let v80;
FuzzerInjectionPoint(86);
    try { v80 = f34(a6, 6, v29); } catch (e) {}
FuzzerInjectionPoint(87);
    v80 ?? v80;
FuzzerInjectionPoint(88);
    const v82 = v80 ?? v80;
FuzzerInjectionPoint(89);
    v82 ?? v82;
FuzzerInjectionPoint(90);
    const v84 = v80 ?? v80;
FuzzerInjectionPoint(91);
    v84 ?? v84;
FuzzerInjectionPoint(92);
    f34(f34);
FuzzerInjectionPoint(93);
    return f34(v29);
FuzzerInjectionPoint(94);
}
FuzzerInjectionPoint(95);
const v88 = f3();
FuzzerInjectionPoint(96);
f3();
FuzzerInjectionPoint(97);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(98);
f3(v88, f3, 6);