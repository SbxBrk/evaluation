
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
    const v15 = f13();
FuzzerInjectionPoint(16);
    const v16 = a4.name;
FuzzerInjectionPoint(17);
    const v17 = v16.concat(v16);
FuzzerInjectionPoint(18);
    const v20 = Symbol.iterator;
FuzzerInjectionPoint(19);
    const v22 = {

        [v20]() {
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    const v23 = Math.cosh(f1);
FuzzerInjectionPoint(24);
    class C24 {

    }
FuzzerInjectionPoint(26);
    function f25(a26, a27, a28) {
FuzzerInjectionPoint(27);
        return a28;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    let v29 = 0;
FuzzerInjectionPoint(30);
    v29++;
FuzzerInjectionPoint(31);
    class C31 extends a4 {

    }
FuzzerInjectionPoint(33);
    const v32 = C31.of(v16);
FuzzerInjectionPoint(34);
    try { v32.forEach(v9); } catch (e) {}
FuzzerInjectionPoint(35);
    const v34 = %WasmStruct();
FuzzerInjectionPoint(36);
    const v35 = new Float32Array();
FuzzerInjectionPoint(37);
    const v36 = v35.entries();
FuzzerInjectionPoint(38);
    const v37 = v36.toArray();
FuzzerInjectionPoint(39);
    v37.join(v37);
FuzzerInjectionPoint(40);
    const v40 = new Int32Array(C24, v23);
FuzzerInjectionPoint(41);
    v40.entries();
FuzzerInjectionPoint(42);
    function f42() {
FuzzerInjectionPoint(43);
        return Float32Array;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    const v43 = f42.valueOf();
FuzzerInjectionPoint(46);
    const v44 = v43.bind(v43, v43, Int32Array, f25);
FuzzerInjectionPoint(47);
    v44.name = v44;
FuzzerInjectionPoint(48);
    const v45 = f42.apply;
FuzzerInjectionPoint(49);
    let v46;
FuzzerInjectionPoint(50);
    try { v46 = v45(v17); } catch (e) {}
FuzzerInjectionPoint(51);
    v46 ?? v46;
FuzzerInjectionPoint(52);
    class C49 extends Date {

    }
FuzzerInjectionPoint(54);
    function f50() {
FuzzerInjectionPoint(55);
        return -14;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    function f51(a52, a53, a54) {
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    const v55 = `
FuzzerInjectionPoint(60);
    `;
FuzzerInjectionPoint(61);
    const v56 = v55.toUpperCase;
FuzzerInjectionPoint(62);
    v56.name = v56;
FuzzerInjectionPoint(63);
    ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).every(f51);
FuzzerInjectionPoint(64);
    Float32Array | arguments;
FuzzerInjectionPoint(65);
    const v61 = %WasmArray();
FuzzerInjectionPoint(66);
    const v62 = [-1000000.0];
FuzzerInjectionPoint(67);
    try { v62.every(); } catch (e) {}
FuzzerInjectionPoint(68);
    function f64(a65, a66, a67) {
FuzzerInjectionPoint(69);
        return a3;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    const v68 = f64();
FuzzerInjectionPoint(72);
    const t71 = v68.constructor;
FuzzerInjectionPoint(73);
    const t72 = t71();
FuzzerInjectionPoint(74);
    const v71 = t72();
FuzzerInjectionPoint(75);
    try {
FuzzerInjectionPoint(76);
        v15.log(v22, -14);
FuzzerInjectionPoint(77);
    } catch(e73) {
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
    const v74 = new v68(f64, v36, f42, v71);
FuzzerInjectionPoint(80);
    v74.findLast(f50);
FuzzerInjectionPoint(81);
    return v68;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
const v76 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(84);
f1(v76, v76, v76);
FuzzerInjectionPoint(85);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(86);
f1(Float32Array, Float32Array, v76);