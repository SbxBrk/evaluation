
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    class C8 {

    }
FuzzerInjectionPoint(7);
    let v9;
FuzzerInjectionPoint(8);
    try { v9 = new C8(); } catch (e) {}
FuzzerInjectionPoint(9);
    try { v9.toLocaleString(v9, a6, v9); } catch (e) {}
FuzzerInjectionPoint(10);
    const t9 = v9.constructor;
FuzzerInjectionPoint(11);
    const v12 = new t9();
FuzzerInjectionPoint(12);
    v12.constructor;
FuzzerInjectionPoint(13);
    const v14 = v9.constructor;
FuzzerInjectionPoint(14);
    try { new v14(); } catch (e) {}
FuzzerInjectionPoint(15);
    new v14();
FuzzerInjectionPoint(16);
    Math.abs();
FuzzerInjectionPoint(17);
    const v19 = Math.log10(Math);
FuzzerInjectionPoint(18);
    const v20 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(19);
    try { v20.indexOf(Math); } catch (e) {}
FuzzerInjectionPoint(20);
    const v22 = [-1000000.0];
FuzzerInjectionPoint(21);
    v22[0] = v22;
FuzzerInjectionPoint(22);
    v22.toString();
FuzzerInjectionPoint(23);
    function f24(a25, a26, a27) {
FuzzerInjectionPoint(24);
        a25 + a25;
FuzzerInjectionPoint(25);
        a26 & a26;
FuzzerInjectionPoint(26);
        a25 & a25;
FuzzerInjectionPoint(27);
        const v31 = a26 / a26;
FuzzerInjectionPoint(28);
        v31 & v31;
FuzzerInjectionPoint(29);
        let v33 = a26 ?? a26;
FuzzerInjectionPoint(30);
        -v33;
FuzzerInjectionPoint(31);
        Number.isNaN(v33--);
FuzzerInjectionPoint(32);
        a27 ?? a27;
FuzzerInjectionPoint(33);
        const v39 = a25.caller;
FuzzerInjectionPoint(34);
        v39 ?? v39;
FuzzerInjectionPoint(35);
        v39 ?? v39;
FuzzerInjectionPoint(36);
        const v42 = v39 ?? v39;
FuzzerInjectionPoint(37);
        v42 ?? v42;
FuzzerInjectionPoint(38);
        a25.g = a25;
FuzzerInjectionPoint(39);
        let v44 = 85;
FuzzerInjectionPoint(40);
        v44--;
FuzzerInjectionPoint(41);
        try { new Int32Array(f0, f0, v39); } catch (e) {}
FuzzerInjectionPoint(42);
        Int32Array.d = Int32Array;
FuzzerInjectionPoint(43);
        const v50 = new Int32Array(4, a26, 4);
FuzzerInjectionPoint(44);
        function f51(a52, a53, a54) {
FuzzerInjectionPoint(45);
            return BigInt64Array;
FuzzerInjectionPoint(46);
        }
FuzzerInjectionPoint(47);
        const v55 = f51(4, f51, v44);
FuzzerInjectionPoint(48);
        class C57 {

        }
FuzzerInjectionPoint(50);
        function f58(a59, a60, a61, a62) {
FuzzerInjectionPoint(51);
            const v63 = { 10000: C57 };
FuzzerInjectionPoint(52);
            return a62;
FuzzerInjectionPoint(53);
        }
FuzzerInjectionPoint(54);
        f58(C57, f58(C57, "3"));
FuzzerInjectionPoint(55);
        const v66 = v55 ?? v55;
FuzzerInjectionPoint(56);
        try { v66.of(); } catch (e) {}
FuzzerInjectionPoint(57);
        %OptimizeFunctionOnNextCall(f51);
FuzzerInjectionPoint(58);
        return v50;
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    f24.h = f24;
FuzzerInjectionPoint(61);
    let v68;
FuzzerInjectionPoint(62);
    try { v68 = f24(v19, v19, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(63);
    (v68 ?? v68)?.indexOf;
FuzzerInjectionPoint(64);
    f24(f24);
FuzzerInjectionPoint(65);
    f24(v20, v22);
FuzzerInjectionPoint(66);
    return f0;
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
f4();
FuzzerInjectionPoint(69);
f4(f4, BigUint64Array, f0);
FuzzerInjectionPoint(70);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(71);
f4();