
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { a3(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v6 = a3.name;
FuzzerInjectionPoint(4);
    let v7;
FuzzerInjectionPoint(5);
    try { v7 = v6.trimEnd(v6); } catch (e) {}
FuzzerInjectionPoint(6);
    try { v7.padEnd(); } catch (e) {}
FuzzerInjectionPoint(7);
    const v10 = -14 - -14;
FuzzerInjectionPoint(8);
    function F11() {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    F11.length;
FuzzerInjectionPoint(12);
    class C14 extends F11 {

        #e;

        static #a;

    }
FuzzerInjectionPoint(16);
    function f15() {
FuzzerInjectionPoint(17);
        return { e: C14 };
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f15();
FuzzerInjectionPoint(20);
    f15();
FuzzerInjectionPoint(21);
    const v19 = a4.name;
FuzzerInjectionPoint(22);
    let v20;
FuzzerInjectionPoint(23);
    try { v20 = v19.concat(); } catch (e) {}
FuzzerInjectionPoint(24);
    try { v20.toLowerCase(); } catch (e) {}
FuzzerInjectionPoint(25);
    Math.a = Math;
FuzzerInjectionPoint(26);
    const v23 = Math.cosh();
FuzzerInjectionPoint(27);
    class C24 {

    }
FuzzerInjectionPoint(29);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    class C29 extends a4 {

    }
FuzzerInjectionPoint(33);
    const v30 = C29.of(Float32Array, C29, C29, f25);
FuzzerInjectionPoint(34);
    try { v30.forEach(v10); } catch (e) {}
FuzzerInjectionPoint(35);
    const v32 = new Float32Array();
FuzzerInjectionPoint(36);
    const v33 = v32.entries();
FuzzerInjectionPoint(37);
    let v34;
FuzzerInjectionPoint(38);
    try { v34 = v33.toArray(); } catch (e) {}
FuzzerInjectionPoint(39);
    v34.join(v34, a4, v34, Float32Array);
FuzzerInjectionPoint(40);
    const v37 = new Int32Array(C24, v23);
FuzzerInjectionPoint(41);
    v37.entries();
FuzzerInjectionPoint(42);
    function f39() {
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v40 = f39.valueOf();
FuzzerInjectionPoint(45);
    let v41;
FuzzerInjectionPoint(46);
    try { v41 = v40.bind(v40, v40, Int32Array, f25, v33); } catch (e) {}
FuzzerInjectionPoint(47);
    v41.name = v41;
FuzzerInjectionPoint(48);
    const v42 = f39.apply;
FuzzerInjectionPoint(49);
    let v43;
FuzzerInjectionPoint(50);
    try { v43 = v42(); } catch (e) {}
FuzzerInjectionPoint(51);
    v43 ?? v43;
FuzzerInjectionPoint(52);
    function f45() {
FuzzerInjectionPoint(53);
        return f1;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    function f46(a47, a48, a49) {
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    const v50 = `
FuzzerInjectionPoint(58);
    `;
FuzzerInjectionPoint(59);
    const v51 = v50.toUpperCase;
FuzzerInjectionPoint(60);
    v51.name = v51;
FuzzerInjectionPoint(61);
    ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).every(f46);
FuzzerInjectionPoint(62);
    const v54 = [-1000000.0];
FuzzerInjectionPoint(63);
    try { v54.every(f45); } catch (e) {}
FuzzerInjectionPoint(64);
    function f56(a57, a58, a59) {
FuzzerInjectionPoint(65);
        return a3;
FuzzerInjectionPoint(66);
    }
FuzzerInjectionPoint(67);
    const v60 = f56();
FuzzerInjectionPoint(68);
    const t67 = v60.constructor;
FuzzerInjectionPoint(69);
    const t68 = t67();
FuzzerInjectionPoint(70);
    t68();
FuzzerInjectionPoint(71);
    const v64 = new v60(f1, Float32Array);
FuzzerInjectionPoint(72);
    v64.findLast(f45);
FuzzerInjectionPoint(73);
    return v60;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
const v66 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(76);
f1(v66, v66, v66);
FuzzerInjectionPoint(77);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(78);
f1(Float32Array, Float32Array, v66);