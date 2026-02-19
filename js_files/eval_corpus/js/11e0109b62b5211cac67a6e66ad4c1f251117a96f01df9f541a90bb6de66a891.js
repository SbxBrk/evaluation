
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a3.name;
FuzzerInjectionPoint(3);
    const v6 = v5.trimEnd(v5);
FuzzerInjectionPoint(4);
    try { v6.padEnd(f1, Float32Array, a4, a4, a4); } catch (e) {}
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
    const v15 = f13();
FuzzerInjectionPoint(16);
    const v16 = a4.name;
FuzzerInjectionPoint(17);
    let v17;
FuzzerInjectionPoint(18);
    try { v17 = v16.concat(v16); } catch (e) {}
FuzzerInjectionPoint(19);
    const v20 = Symbol.iterator;
FuzzerInjectionPoint(20);
    const v22 = {

        [v20]() {
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    const v23 = Math.cosh(v16);
FuzzerInjectionPoint(25);
    class C24 {

    }
FuzzerInjectionPoint(27);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(28);
        return a28;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    let v29 = 0;
FuzzerInjectionPoint(31);
    v29++;
FuzzerInjectionPoint(32);
    class C31 extends a4 {

    }
FuzzerInjectionPoint(34);
    const v32 = C31.of(v16);
FuzzerInjectionPoint(35);
    try { v32.forEach(v9); } catch (e) {}
FuzzerInjectionPoint(36);
    const v34 = new Float32Array();
FuzzerInjectionPoint(37);
    const v35 = v34.entries();
FuzzerInjectionPoint(38);
    const v36 = v35.toArray();
FuzzerInjectionPoint(39);
    v36.join(v36);
FuzzerInjectionPoint(40);
    const v39 = new Int32Array(C24, v23);
FuzzerInjectionPoint(41);
    v39.entries();
FuzzerInjectionPoint(42);
    function f41() {
FuzzerInjectionPoint(43);
        return -14;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    const v42 = f41.valueOf();
FuzzerInjectionPoint(46);
    const v43 = v42.bind(v42, v42, Int32Array, f25);
FuzzerInjectionPoint(47);
    v43.name = v43;
FuzzerInjectionPoint(48);
    const v44 = f41.apply;
FuzzerInjectionPoint(49);
    let v45;
FuzzerInjectionPoint(50);
    try { v45 = v44(v17); } catch (e) {}
FuzzerInjectionPoint(51);
    v45 ?? v45;
FuzzerInjectionPoint(52);
    class C48 extends Date {

    }
FuzzerInjectionPoint(54);
    function f49() {
FuzzerInjectionPoint(55);
        return Date;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    function f50(a51, a52, a53) {
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    const v54 = `
FuzzerInjectionPoint(60);
    `;
FuzzerInjectionPoint(61);
    const v55 = v54.toUpperCase;
FuzzerInjectionPoint(62);
    v55.name = v55;
FuzzerInjectionPoint(63);
    ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).every(f50);
FuzzerInjectionPoint(64);
    Float32Array | arguments;
FuzzerInjectionPoint(65);
    const v60 = %WasmArray();
FuzzerInjectionPoint(66);
    const v61 = [-1000000.0];
FuzzerInjectionPoint(67);
    try { v61.every(); } catch (e) {}
FuzzerInjectionPoint(68);
    function f63(a64, a65, a66) {
FuzzerInjectionPoint(69);
        return a3;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    const v67 = f63();
FuzzerInjectionPoint(72);
    const t71 = v67.constructor;
FuzzerInjectionPoint(73);
    const t72 = t71();
FuzzerInjectionPoint(74);
    const v70 = t72();
FuzzerInjectionPoint(75);
    try {
FuzzerInjectionPoint(76);
        v15.log(f1);
FuzzerInjectionPoint(77);
    } catch(e72) {
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
    const v73 = new v67(f63, v35, f41, v70);
FuzzerInjectionPoint(80);
    v73.findLast(f49);
FuzzerInjectionPoint(81);
    return v67;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
const v75 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(84);
f1(v75, v75, v75);
FuzzerInjectionPoint(85);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(86);
f1(Float32Array, Float32Array, v75);