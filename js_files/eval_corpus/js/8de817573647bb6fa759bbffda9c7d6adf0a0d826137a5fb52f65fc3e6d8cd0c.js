
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a3.name;
FuzzerInjectionPoint(3);
    const v6 = v5.trimEnd(v5);
FuzzerInjectionPoint(4);
    try { v6.padEnd(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v9 = -14 - -14;
FuzzerInjectionPoint(6);
    function F10() {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C12 extends F10 {

        #e;

    }
FuzzerInjectionPoint(12);
    function f13() {
FuzzerInjectionPoint(13);
        return { e: C12 };
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f13();
FuzzerInjectionPoint(16);
    const v16 = a4.name;
FuzzerInjectionPoint(17);
    let v17;
FuzzerInjectionPoint(18);
    try { v17 = v16.concat(); } catch (e) {}
FuzzerInjectionPoint(19);
    v17.toLowerCase();
FuzzerInjectionPoint(20);
    const v21 = Symbol.iterator;
FuzzerInjectionPoint(21);
    const v23 = {

        [v21]() {
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    const v24 = Math.cosh(f1);
FuzzerInjectionPoint(26);
    class C25 {

    }
FuzzerInjectionPoint(28);
    function f26(a27, a28, a29) {
FuzzerInjectionPoint(29);
        return a28;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    class C30 extends a4 {

    }
FuzzerInjectionPoint(33);
    const v31 = C30.of();
FuzzerInjectionPoint(34);
    try { v31.forEach(v9); } catch (e) {}
FuzzerInjectionPoint(35);
    const v33 = new Float32Array();
FuzzerInjectionPoint(36);
    const v34 = v33.entries();
FuzzerInjectionPoint(37);
    const v35 = v34.toArray();
FuzzerInjectionPoint(38);
    v35.join(v35);
FuzzerInjectionPoint(39);
    const v38 = new Int32Array(C25, v24);
FuzzerInjectionPoint(40);
    v38.entries();
FuzzerInjectionPoint(41);
    function f40() {
FuzzerInjectionPoint(42);
        return a3;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v41 = f40.valueOf();
FuzzerInjectionPoint(45);
    let v42;
FuzzerInjectionPoint(46);
    try { v42 = v41.bind(v41, v41, Int32Array, f26, v34); } catch (e) {}
FuzzerInjectionPoint(47);
    v42.name = v42;
FuzzerInjectionPoint(48);
    const v43 = f40.apply;
FuzzerInjectionPoint(49);
    let v44;
FuzzerInjectionPoint(50);
    try { v44 = v43(v17); } catch (e) {}
FuzzerInjectionPoint(51);
    v44 ?? v44;
FuzzerInjectionPoint(52);
    class C47 extends Date {

    }
FuzzerInjectionPoint(54);
    function f48() {
FuzzerInjectionPoint(55);
        return f1;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    function f49(a50, a51, a52) {
FuzzerInjectionPoint(58);
        return a51;
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    const v53 = `
FuzzerInjectionPoint(61);
    `;
FuzzerInjectionPoint(62);
    const v54 = v53.toUpperCase;
FuzzerInjectionPoint(63);
    v54.name = v54;
FuzzerInjectionPoint(64);
    ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).every(f49);
FuzzerInjectionPoint(65);
    const v57 = [-1000000.0];
FuzzerInjectionPoint(66);
    try { v57.every(); } catch (e) {}
FuzzerInjectionPoint(67);
    function f59(a60, a61, a62) {
FuzzerInjectionPoint(68);
        return a3;
FuzzerInjectionPoint(69);
    }
FuzzerInjectionPoint(70);
    const v63 = f59(v34, f48, Float32Array);
FuzzerInjectionPoint(71);
    const t70 = v63.constructor;
FuzzerInjectionPoint(72);
    const t71 = t70();
FuzzerInjectionPoint(73);
    const v67 = new v63(f59, v34, f40, t71(), Float32Array);
FuzzerInjectionPoint(74);
    v67.findLast(f48);
FuzzerInjectionPoint(75);
    return v63;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
const v69 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(78);
f1(v69, v69, v69);
FuzzerInjectionPoint(79);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(80);
f1(Float32Array, Float32Array, v69);