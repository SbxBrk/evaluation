
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a3.name;
FuzzerInjectionPoint(3);
    v5.trimEnd(v5);
FuzzerInjectionPoint(4);
    const v8 = -14 - -14;
FuzzerInjectionPoint(5);
    function F9() {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C11 extends F9 {

        #e;

    }
FuzzerInjectionPoint(11);
    function f12() {
FuzzerInjectionPoint(12);
        return a4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f12();
FuzzerInjectionPoint(15);
    const v14 = a4.name;
FuzzerInjectionPoint(16);
    let v15;
FuzzerInjectionPoint(17);
    try { v15 = v14.concat(f1); } catch (e) {}
FuzzerInjectionPoint(18);
    const v18 = Symbol.iterator;
FuzzerInjectionPoint(19);
    const v20 = {

        [v18]() {
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    const v21 = Math.cosh(C11);
FuzzerInjectionPoint(24);
    class C22 {

    }
FuzzerInjectionPoint(26);
    function f23(a24, a25, a26) {
FuzzerInjectionPoint(27);
        return a24;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    class C27 extends a4 {

    }
FuzzerInjectionPoint(31);
    const v28 = C27.of();
FuzzerInjectionPoint(32);
    let v29;
FuzzerInjectionPoint(33);
    try { v29 = v28.forEach(v8); } catch (e) {}
FuzzerInjectionPoint(34);
    const v30 = new Float32Array();
FuzzerInjectionPoint(35);
    const v31 = v30.entries();
FuzzerInjectionPoint(36);
    const v32 = v31.toArray();
FuzzerInjectionPoint(37);
    const v33 = v32.join(v32);
FuzzerInjectionPoint(38);
    const v35 = new Int32Array(C22, v21);
FuzzerInjectionPoint(39);
    v35.entries();
FuzzerInjectionPoint(40);
    function f37() {
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v38 = f37.valueOf(v15, Symbol);
FuzzerInjectionPoint(43);
    const v39 = v38.bind(v38, v38, Int32Array, f23);
FuzzerInjectionPoint(44);
    v39.name = v39;
FuzzerInjectionPoint(45);
    const v40 = f37.apply;
FuzzerInjectionPoint(46);
    let v41;
FuzzerInjectionPoint(47);
    try { v41 = v40(v15); } catch (e) {}
FuzzerInjectionPoint(48);
    v41 ?? v41;
FuzzerInjectionPoint(49);
    class C44 extends Date {

    }
FuzzerInjectionPoint(51);
    function f45() {
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    function f46(a47, a48, a49) {
FuzzerInjectionPoint(54);
        return f1;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    const v50 = `
FuzzerInjectionPoint(57);
    `;
FuzzerInjectionPoint(58);
    const v51 = v50.toUpperCase;
FuzzerInjectionPoint(59);
    v51.name = v51;
FuzzerInjectionPoint(60);
    ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).every(f46);
FuzzerInjectionPoint(61);
    Float32Array | arguments;
FuzzerInjectionPoint(62);
    const v56 = %WasmArray();
FuzzerInjectionPoint(63);
    const v57 = [-1000000.0];
FuzzerInjectionPoint(64);
    try { v57.every(f1); } catch (e) {}
FuzzerInjectionPoint(65);
    function f59(a60, a61, a62) {
FuzzerInjectionPoint(66);
        return a3;
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    const v63 = f59(Float32Array, v33, v15);
FuzzerInjectionPoint(69);
    const v64 = v63.constructor;
FuzzerInjectionPoint(70);
    const t69 = v64();
FuzzerInjectionPoint(71);
    t69(v29, v30, v64);
FuzzerInjectionPoint(72);
    const v67 = new v63(f59, v31);
FuzzerInjectionPoint(73);
    v67.findLast(f45);
FuzzerInjectionPoint(74);
    return v63;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
const v69 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(77);
f1(v69, v69, v69);
FuzzerInjectionPoint(78);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(79);
f1(Float32Array, Float32Array, v69);