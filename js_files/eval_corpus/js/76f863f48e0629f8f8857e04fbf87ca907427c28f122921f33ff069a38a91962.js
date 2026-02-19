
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
    }
FuzzerInjectionPoint(13);
    f12();
FuzzerInjectionPoint(14);
    const v14 = a4.name;
FuzzerInjectionPoint(15);
    let v15;
FuzzerInjectionPoint(16);
    try { v15 = v14.concat(); } catch (e) {}
FuzzerInjectionPoint(17);
    const v18 = Symbol.iterator;
FuzzerInjectionPoint(18);
    const v20 = {

        [v18]() {
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    const v21 = Math.cosh(f1);
FuzzerInjectionPoint(23);
    class C22 {

    }
FuzzerInjectionPoint(25);
    function f23(a24, a25, a26) {
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    class C27 extends a4 {

    }
FuzzerInjectionPoint(29);
    const v28 = C27.of(f1, f12);
FuzzerInjectionPoint(30);
    let v29;
FuzzerInjectionPoint(31);
    try { v29 = v28.forEach(v8); } catch (e) {}
FuzzerInjectionPoint(32);
    const v30 = new Float32Array();
FuzzerInjectionPoint(33);
    const v31 = v30.entries();
FuzzerInjectionPoint(34);
    const v32 = v31.toArray(f1, v30, v20, a4);
FuzzerInjectionPoint(35);
    const v33 = v32.join(v32);
FuzzerInjectionPoint(36);
    const v35 = new Int32Array(C22, v21);
FuzzerInjectionPoint(37);
    v35.entries();
FuzzerInjectionPoint(38);
    function f37() {
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    const v38 = f37.valueOf();
FuzzerInjectionPoint(41);
    const v39 = v38.bind(v38, v38, Int32Array, f23);
FuzzerInjectionPoint(42);
    v39.name = v39;
FuzzerInjectionPoint(43);
    const v40 = f37.apply;
FuzzerInjectionPoint(44);
    let v41;
FuzzerInjectionPoint(45);
    try { v41 = v40(); } catch (e) {}
FuzzerInjectionPoint(46);
    v41 ?? v41;
FuzzerInjectionPoint(47);
    class C44 extends Date {

    }
FuzzerInjectionPoint(49);
    function f45() {
FuzzerInjectionPoint(50);
        return Date;
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    function f46(a47, a48, a49) {
FuzzerInjectionPoint(53);
        return a49;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    const v50 = `
FuzzerInjectionPoint(56);
    `;
FuzzerInjectionPoint(57);
    const v51 = v50.toUpperCase;
FuzzerInjectionPoint(58);
    v51.name = v51;
FuzzerInjectionPoint(59);
    const v52 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(60);
    let v53 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(61);
    v53--;
FuzzerInjectionPoint(62);
    v52.every(f46);
FuzzerInjectionPoint(63);
    const v57 = {};
FuzzerInjectionPoint(64);
    Float32Array | arguments;
FuzzerInjectionPoint(65);
    const v59 = %WasmArray();
FuzzerInjectionPoint(66);
    const v60 = [-1000000.0];
FuzzerInjectionPoint(67);
    try { v60.every(f1); } catch (e) {}
FuzzerInjectionPoint(68);
    function f62(a63, a64, a65) {
FuzzerInjectionPoint(69);
        return a3;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    const v66 = f62(Float32Array, v33, v15);
FuzzerInjectionPoint(72);
    const t71 = v66.constructor;
FuzzerInjectionPoint(73);
    const t72 = t71();
FuzzerInjectionPoint(74);
    t72(v29);
FuzzerInjectionPoint(75);
    const v70 = new v66(f62, v31);
FuzzerInjectionPoint(76);
    v70.findLast(f45);
FuzzerInjectionPoint(77);
    return v66;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
const v72 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(80);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(81);
f1(Float32Array, Float32Array, v72);