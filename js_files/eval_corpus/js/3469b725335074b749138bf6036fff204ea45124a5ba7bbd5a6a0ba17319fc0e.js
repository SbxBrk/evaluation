
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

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
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v10 = new Int16Array(v2);
FuzzerInjectionPoint(11);
    const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(12);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(13);
        a15 ?? a15;
FuzzerInjectionPoint(14);
        a13[3] = a13;
FuzzerInjectionPoint(15);
        const v17 = a14 ?? a14;
FuzzerInjectionPoint(16);
        const v18 = v17 ?? v17;
FuzzerInjectionPoint(17);
        const v19 = a15 ?? a15;
FuzzerInjectionPoint(18);
        v19 ?? v19;
FuzzerInjectionPoint(19);
        const v21 = a13.caller;
FuzzerInjectionPoint(20);
        v21 ?? v21;
FuzzerInjectionPoint(21);
        v21 ?? v21;
FuzzerInjectionPoint(22);
        const v24 = v21 ?? v21;
FuzzerInjectionPoint(23);
        v24 ?? v24;
FuzzerInjectionPoint(24);
        a13.g = v21;
FuzzerInjectionPoint(25);
        4 < 4;
FuzzerInjectionPoint(26);
        Int32Array.length;
FuzzerInjectionPoint(27);
        Int32Array.a = Int32Array;
FuzzerInjectionPoint(28);
        const v30 = new Int32Array(C8, v21, v24);
FuzzerInjectionPoint(29);
        let v31;
FuzzerInjectionPoint(30);
        try { v31 = v30.entries(); } catch (e) {}
FuzzerInjectionPoint(31);
        try { v31.reduce(-461.909884779403); } catch (e) {}
FuzzerInjectionPoint(32);
        try { v31.reduce(v7); } catch (e) {}
FuzzerInjectionPoint(33);
        function f34(a35, a36, a37) {
FuzzerInjectionPoint(34);
            return { __proto__: v19, d: a14, ...v30 };
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
        f34.b = f34;
FuzzerInjectionPoint(37);
        const v39 = f34(v10, v18, f12);
FuzzerInjectionPoint(38);
        v39 ?? v39;
FuzzerInjectionPoint(39);
        v39 ?? v39;
FuzzerInjectionPoint(40);
        let v42;
FuzzerInjectionPoint(41);
        try { v42 = v2.every(f34, v30); } catch (e) {}
FuzzerInjectionPoint(42);
        v42 && v42;
FuzzerInjectionPoint(43);
        v10.byteLength;
FuzzerInjectionPoint(44);
        let v46;
FuzzerInjectionPoint(45);
        try { v46 = ("sort").link(v7); } catch (e) {}
FuzzerInjectionPoint(46);
        const v47 = v46?.trimRight;
FuzzerInjectionPoint(47);
        try { new v47(); } catch (e) {}
FuzzerInjectionPoint(48);
        try { C8["sort"](); } catch (e) {}
FuzzerInjectionPoint(49);
        return f34;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    for (const v50 of v10) {
FuzzerInjectionPoint(52);
        v50 * v50;
FuzzerInjectionPoint(53);
        C1[Symbol];
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    const v54 = f12(v11);
FuzzerInjectionPoint(56);
    v54.call(v54);
FuzzerInjectionPoint(57);
    return a5;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
const v56 = f3(C1, f3, f3);
FuzzerInjectionPoint(60);
const v57 = f3(-461.909884779403, f3, v56);
FuzzerInjectionPoint(61);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(62);
f3(v2, v56, v57);