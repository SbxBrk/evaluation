
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    "zf" == "zf";
FuzzerInjectionPoint(3);
    const v8 = {

        d: -333809296,

        c: "N3siP",

        [-333809296]: -333809296,

        valueOf(a6) {
FuzzerInjectionPoint(8);
            let v7 = WebAssembly.JSTag;
FuzzerInjectionPoint(9);
            return this;
FuzzerInjectionPoint(10);
        },

        ["N3siP"]: "N3siP",

        h: "N3siP",

        __proto__: "N3siP",

        a: "zf",

    };
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v9 = f0();
FuzzerInjectionPoint(19);
const v10 = f0();
FuzzerInjectionPoint(20);
const v11 = f0();
FuzzerInjectionPoint(21);
let v12 = 0n;
FuzzerInjectionPoint(22);
v12--;
FuzzerInjectionPoint(23);
function f16(a17, a18) {
FuzzerInjectionPoint(24);
    const v19 = {

        c: 132800323n,

        f: v10,

        h: a17,

        a: v11,

        g: v10,

        10: a17,

        15: a17,

        e: v11,

        d: a17,

        b: v10,

        __proto__: v11,

    };
FuzzerInjectionPoint(37);
    return v19;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f16(v9, v10);
FuzzerInjectionPoint(40);
f16(v11, 2147483649n);
FuzzerInjectionPoint(41);
const v22 = f16(v11, v10);
FuzzerInjectionPoint(42);
const v23 = [Infinity,-2.914286703189843,2.2250738585072014e-308,0.9129597076037095,1.7976931348623157e+308,1.0,0.9115736645537189];
FuzzerInjectionPoint(43);
try { v23.findLast(v22); } catch (e) {}
FuzzerInjectionPoint(44);
const v25 = [2.0,117648.25350304972,388679.0774436896,-1.7976931348623157e+308,-48.750802460942396,-237310.61686052545,5.0,1e-15];
FuzzerInjectionPoint(45);
const v26 = [-1.048644350764701e+308,1.5784746604110556e+308,-1.010339348611485e+308,-4.0,937.8632373497956,-1.300017437416758e+308,4.981421008373341e+307,4.0];
FuzzerInjectionPoint(46);
8 & 8;
FuzzerInjectionPoint(47);
Array(16);
FuzzerInjectionPoint(48);
function f32() {
FuzzerInjectionPoint(49);
    const v37 = {

        g: -677348.0286349363,

        get a() {
FuzzerInjectionPoint(52);
            return `e${0.01916964444945002}bigint${-677348.0286349363}symbol`;
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
    return v37;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
const v39 = new Int32Array(8);
FuzzerInjectionPoint(58);
const v40 = v39?.constructor;
FuzzerInjectionPoint(59);
try { new v40(v26, v23, v23); } catch (e) {}
FuzzerInjectionPoint(60);
const v44 = new Float64Array(1024);
FuzzerInjectionPoint(61);
new Uint16Array(10);
FuzzerInjectionPoint(62);
function f48() {
FuzzerInjectionPoint(63);
    -4294967297 + -4294967297;
FuzzerInjectionPoint(64);
    const v53 = Math.abs(-5.918996314904348);
FuzzerInjectionPoint(65);
    v44.buffer = v25;
FuzzerInjectionPoint(66);
    4096 << 4096;
FuzzerInjectionPoint(67);
    Float32Array.length = Float32Array;
FuzzerInjectionPoint(68);
    const v57 = new Float32Array(4096);
FuzzerInjectionPoint(69);
    new Uint16Array(1);
FuzzerInjectionPoint(70);
    try { new Int8Array(1, v57, v44); } catch (e) {}
FuzzerInjectionPoint(71);
    new Int8Array(3382);
FuzzerInjectionPoint(72);
    const v65 = !v53;
FuzzerInjectionPoint(73);
    const v67 = new WeakMap();
FuzzerInjectionPoint(74);
    class C68 {

        constructor(a70, a71) {
FuzzerInjectionPoint(76);
            v67.set(v67).set(this);
FuzzerInjectionPoint(77);
        }

    }
FuzzerInjectionPoint(79);
    const v74 = new C68(v67, C68);
FuzzerInjectionPoint(80);
    const v75 = v74.constructor;
FuzzerInjectionPoint(81);
    new v75(v75);
FuzzerInjectionPoint(82);
    new C68();
FuzzerInjectionPoint(83);
    const v78 = new C68();
FuzzerInjectionPoint(84);
    const t83 = v78.constructor;
FuzzerInjectionPoint(85);
    new t83();
FuzzerInjectionPoint(86);
    !v65;
FuzzerInjectionPoint(87);
    const v83 = 1222 >>> 1222;
FuzzerInjectionPoint(88);
    Int8Array.prototype = Int8Array;
FuzzerInjectionPoint(89);
    v10[9] = v57;
FuzzerInjectionPoint(90);
    BigInt64Array.prototype = BigInt64Array;
FuzzerInjectionPoint(91);
    new BigInt64Array(405);
FuzzerInjectionPoint(92);
    new Float64Array(9);
FuzzerInjectionPoint(93);
    BigInt64Array.a = BigInt64Array;
FuzzerInjectionPoint(94);
    new BigInt64Array(2316);
FuzzerInjectionPoint(95);
    const v95 = new Int8Array(v83);
FuzzerInjectionPoint(96);
    try { v95.toString(); } catch (e) {}
FuzzerInjectionPoint(97);
    const v97 = v95[32];
FuzzerInjectionPoint(98);
    v97 ?? v97;
FuzzerInjectionPoint(99);
    try { v97["log"](Int8Array, Int8Array, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(100);
    Array.prototype;
FuzzerInjectionPoint(101);
    new Date();
FuzzerInjectionPoint(102);
    let v104;
FuzzerInjectionPoint(103);
    try { v104 = v97.toString(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(104);
    v104 ?? v104;
FuzzerInjectionPoint(105);
    const v106 = v65 & -4294967297;
FuzzerInjectionPoint(106);
    v106 & v106;
FuzzerInjectionPoint(107);
}
FuzzerInjectionPoint(108);
f48.prototype;
FuzzerInjectionPoint(109);
f48();
FuzzerInjectionPoint(110);
try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(111);
v26[Symbol.matchAll] = Float64Array;
FuzzerInjectionPoint(112);
v23["concat"](...v23, f48, f32, 8, ..."concat", Uint16Array)[23];
FuzzerInjectionPoint(113);
f48();
FuzzerInjectionPoint(114);
%OptimizeMaglevOnNextCall(f48);
FuzzerInjectionPoint(115);
f48();