
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = [16];
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v7 = a4 ?? a4;
FuzzerInjectionPoint(6);
    class C8 {

    }
FuzzerInjectionPoint(8);
    let v10 = 0;
FuzzerInjectionPoint(9);
    while (v10 < 2) {
FuzzerInjectionPoint(10);
        try { v7(); } catch (e) {}
FuzzerInjectionPoint(11);
        v10++;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v15 = new Int16Array(v2);
FuzzerInjectionPoint(14);
    const v16 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(15);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(16);
        a18[3] = a18;
FuzzerInjectionPoint(17);
        a19 ?? a19;
FuzzerInjectionPoint(18);
        const v22 = a20 ?? a20;
FuzzerInjectionPoint(19);
        const v23 = a18.caller;
FuzzerInjectionPoint(20);
        v23 ?? v23;
FuzzerInjectionPoint(21);
        const v25 = v23 ?? v23;
FuzzerInjectionPoint(22);
        v25 ?? v25;
FuzzerInjectionPoint(23);
        a18.g = v23;
FuzzerInjectionPoint(24);
        Int32Array.a = Int32Array;
FuzzerInjectionPoint(25);
        const v29 = new Int32Array(C8, v23, v25);
FuzzerInjectionPoint(26);
        let v30;
FuzzerInjectionPoint(27);
        try { v30 = v29.entries(); } catch (e) {}
FuzzerInjectionPoint(28);
        try { v30.reduce(v7); } catch (e) {}
FuzzerInjectionPoint(29);
        function f32(a33, a34, a35) {
FuzzerInjectionPoint(30);
            const v36 = a33 ?? a33;
FuzzerInjectionPoint(31);
            const v37 = -a33;
FuzzerInjectionPoint(32);
            const v41 = {

                [a33](a39, a40) {
FuzzerInjectionPoint(34);
                },

                f: a34,

                h: v37,

                b: v37,

                __proto__: v22,

                d: a19,

                10000: v7,

                [4]: "ubgg",

                d: a35,

                ...v29,

            };
FuzzerInjectionPoint(45);
            return v36;
FuzzerInjectionPoint(46);
        }
FuzzerInjectionPoint(47);
        const v42 = f32();
FuzzerInjectionPoint(48);
        v42 ?? v42;
FuzzerInjectionPoint(49);
        try { v2.every(f32, v29); } catch (e) {}
FuzzerInjectionPoint(50);
        v15.byteLength;
FuzzerInjectionPoint(51);
        try { ("sort").link(v7); } catch (e) {}
FuzzerInjectionPoint(52);
        let v48;
FuzzerInjectionPoint(53);
        try { v48 = C8["sort"](); } catch (e) {}
FuzzerInjectionPoint(54);
        v48 ?? v48;
FuzzerInjectionPoint(55);
        return f32;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    f17("ubgg");
FuzzerInjectionPoint(58);
    for (const v51 of v15) {
FuzzerInjectionPoint(59);
        C0[Symbol];
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    f17(v16);
FuzzerInjectionPoint(62);
    return C0;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
f3(v2, v2, f3);
FuzzerInjectionPoint(65);
f3("ubgg", f3, C0);
FuzzerInjectionPoint(66);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(67);
f3();