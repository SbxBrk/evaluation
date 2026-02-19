
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
C2.d = -12;
FuzzerInjectionPoint(4);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    return a5 % a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new Int16Array(2);
FuzzerInjectionPoint(8);
const v14 = %WasmArray();
FuzzerInjectionPoint(9);
eval = 2;
FuzzerInjectionPoint(10);
let v17 = 65537;
FuzzerInjectionPoint(11);
const v20 = -11 - -12;
FuzzerInjectionPoint(12);
const v21 = v17 << v20;
FuzzerInjectionPoint(13);
Math.cosh(v21);
FuzzerInjectionPoint(14);
--v17;
FuzzerInjectionPoint(15);
const v25 = -(~1e-15);
FuzzerInjectionPoint(16);
v20 || v21;
FuzzerInjectionPoint(17);
new Uint8Array(188);
FuzzerInjectionPoint(18);
let v30 = [-2.4208754770424212];
FuzzerInjectionPoint(19);
const v31 = [0.3288411521332846,-3.473261011015312,-1.294563980857601e+308,1000.0,3.0836465435747075e+307,830028.5523344015,-530.7598566734546,9.705608757237197e+305,0.5261197015695566,5.0];
FuzzerInjectionPoint(20);
const v32 = [892948.2892382063,1.0,3.0];
FuzzerInjectionPoint(21);
function f33(a34, a35) {
FuzzerInjectionPoint(22);
    const v47 = {

        [v32]: a35,

        b: v30,

        4: a35,

        d: a35,

        __proto__: v30,

        536870889: a35,

        [a35](a37) {
FuzzerInjectionPoint(30);
            function f38(a39, a40) {
FuzzerInjectionPoint(31);
                Object.defineProperty(v30, "b", { enumerable: true, value: a39 });
FuzzerInjectionPoint(32);
                [1e-15];
FuzzerInjectionPoint(33);
                return [4.0,-9.527084697986083,6.503320566611208,-4.0];
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            let v43;
FuzzerInjectionPoint(36);
            try { v43 = new a35(v31, a37, v32, this, v30, a34, a37); } catch (e) {}
FuzzerInjectionPoint(37);
            a35[781333284] >>= v43;
FuzzerInjectionPoint(38);
            a34.__proto__ = v32;
FuzzerInjectionPoint(39);
        },

    };
FuzzerInjectionPoint(41);
    const v52 = new SharedArrayBuffer(1415, { maxByteLength: 1415 });
FuzzerInjectionPoint(42);
    const v54 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07,

        0x01, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x02, 0x18, 0x01,

        0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76, 0x33,

        0x33, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

        0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07,

        0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01,

        0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x00,

        0x00, 0x00, 0x0A, 0x01, 0x00,

    ])),

    { imports: {

        import_0_v33: f33,

    } });
FuzzerInjectionPoint(56);
    v54.exports;
FuzzerInjectionPoint(57);
    v30 ^= v30;
FuzzerInjectionPoint(58);
    try { v52.grow(); } catch (e) {}
FuzzerInjectionPoint(59);
    return v47;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v57 = f33(v32);
FuzzerInjectionPoint(62);
const v59 = [f33(v32, v30),f33,v31,v30];
FuzzerInjectionPoint(63);
const v60 = [v30,v31,v25];
FuzzerInjectionPoint(64);
class C61 {

    static #a = v59;

    constructor(a63, a64, a65) {
FuzzerInjectionPoint(67);
        try {
FuzzerInjectionPoint(68);
            let v69 = f33(536870912, v57);
FuzzerInjectionPoint(69);
            %PrepareFunctionForOptimization(f33);
FuzzerInjectionPoint(70);
            f33(536870912, v57);
FuzzerInjectionPoint(71);
            f33(536870912, v57);
FuzzerInjectionPoint(72);
            %OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(73);
            v69 &= this;
FuzzerInjectionPoint(74);
            new Int16Array(127);
FuzzerInjectionPoint(75);
            new BigInt64Array(0);
FuzzerInjectionPoint(76);
            new Int32Array(7);
FuzzerInjectionPoint(77);
            f33(536870912, v57);
FuzzerInjectionPoint(78);
            v60.#a;
FuzzerInjectionPoint(79);
        } catch(e83) {
FuzzerInjectionPoint(80);
        }
FuzzerInjectionPoint(81);
    }

    [v32];

    static #d;

    static [v32];

}
FuzzerInjectionPoint(86);
new Uint32Array(10);
FuzzerInjectionPoint(87);
for (let v87 = 0; v87 < 5; v87++) {
FuzzerInjectionPoint(88);
    v87 & v87;
FuzzerInjectionPoint(89);
    v87 & v87;
FuzzerInjectionPoint(90);
}
FuzzerInjectionPoint(91);
class C90 {

    static #b;

}
FuzzerInjectionPoint(94);
new C90();
FuzzerInjectionPoint(95);
const v94 = new BigUint64Array();
FuzzerInjectionPoint(96);
function f95(a96) {
FuzzerInjectionPoint(97);
    function f97(a98) {
FuzzerInjectionPoint(98);
        a98 = a96;
FuzzerInjectionPoint(99);
        return v94;
FuzzerInjectionPoint(100);
    }
FuzzerInjectionPoint(101);
    function f99(a100, a101) {
FuzzerInjectionPoint(102);
        v94[arguments] &= -1e-15;
FuzzerInjectionPoint(103);
        return f99;
FuzzerInjectionPoint(104);
    }
FuzzerInjectionPoint(105);
    new Promise(f99);
FuzzerInjectionPoint(106);
    return a96;
FuzzerInjectionPoint(107);
}
FuzzerInjectionPoint(108);
f95(-1e-15);
FuzzerInjectionPoint(109);
f95();
FuzzerInjectionPoint(110);
%OptimizeFunctionOnNextCall(f95);
FuzzerInjectionPoint(111);
f95();