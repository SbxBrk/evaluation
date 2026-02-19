
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(127);
FuzzerInjectionPoint(2);
let v3 = 3008;
FuzzerInjectionPoint(3);
v3 >> v3;
FuzzerInjectionPoint(4);
const v5 = v3--;
FuzzerInjectionPoint(5);
Int8Array.prototype = Int8Array;
FuzzerInjectionPoint(6);
const v7 = new Int8Array(v3);
FuzzerInjectionPoint(7);
let v8 = v7[2594];
FuzzerInjectionPoint(8);
v8--;
FuzzerInjectionPoint(9);
let v10 = 3;
FuzzerInjectionPoint(10);
try { new Float64Array(v8, v5, v5); } catch (e) {}
FuzzerInjectionPoint(11);
let v13;
FuzzerInjectionPoint(12);
try { v13 = new Float64Array(v3, v3, v2); } catch (e) {}
FuzzerInjectionPoint(13);
const v14 = v13?.constructor;
FuzzerInjectionPoint(14);
try { new v14(Float64Array, Int8Array, v2); } catch (e) {}
FuzzerInjectionPoint(15);
const v16 = new Float64Array(v10);
FuzzerInjectionPoint(16);
v16[2] = v16;
FuzzerInjectionPoint(17);
try { v16.join(Float64Array); } catch (e) {}
FuzzerInjectionPoint(18);
const v18 = [Float64Array,v7];
FuzzerInjectionPoint(19);
const v19 = [Int8Array];
FuzzerInjectionPoint(20);
let v20;
FuzzerInjectionPoint(21);
try { v20 = v19.unshift(v18); } catch (e) {}
FuzzerInjectionPoint(22);
v20--;
FuzzerInjectionPoint(23);
const v22 = [v19,v19,v2,v19];
FuzzerInjectionPoint(24);
function f23(a24, a25, a26, a27) {
FuzzerInjectionPoint(25);
    a24[1];
FuzzerInjectionPoint(26);
    a25[1] = a25;
FuzzerInjectionPoint(27);
    a26++;
FuzzerInjectionPoint(28);
    const v30 = -a27;
FuzzerInjectionPoint(29);
    let v31;
FuzzerInjectionPoint(30);
    try { v31 = a25.every(Int8Array); } catch (e) {}
FuzzerInjectionPoint(31);
    v31 ?? v31;
FuzzerInjectionPoint(32);
    a26 % a26;
FuzzerInjectionPoint(33);
    a27 >>> a27;
FuzzerInjectionPoint(34);
    const v115 = {

        [a25]: a25,

        set b(a36) {
FuzzerInjectionPoint(37);
            const v37 = [649569114,28135,1000,-128,-1];
FuzzerInjectionPoint(38);
            class C38 {

                static {
FuzzerInjectionPoint(40);
                    try { this(); } catch (e) {}
FuzzerInjectionPoint(41);
                    try { v37(); } catch (e) {}
FuzzerInjectionPoint(42);
                }

            }
FuzzerInjectionPoint(44);
            a36 = a24;
FuzzerInjectionPoint(45);
            try { C38["getFloat64"](a26, a24, v30); } catch (e) {}
FuzzerInjectionPoint(46);
            v10 *= v10;
FuzzerInjectionPoint(47);
            super.b;
FuzzerInjectionPoint(48);
            const v45 = this[5];
FuzzerInjectionPoint(49);
            let v46 = WebAssembly.JSTag;
FuzzerInjectionPoint(50);
            let v47 = new WebAssembly.Tag({parameters: ["f32", "f64", "f64", "i64", "f32", "f32", "f64", "i32", "i64"]});
FuzzerInjectionPoint(51);
            const v93 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x1E,

                0x04, 0x60, 0x00, 0x00, 0x60, 0x09, 0x7D, 0x7C, 0x7F, 0x7E,

                0x7D, 0x7F, 0x7F, 0x7F, 0x7C, 0x00, 0x60, 0x06, 0x7F, 0x7C,

                0x7C, 0x7C, 0x7D, 0x7F, 0x00, 0x60, 0x01, 0x7F, 0x01, 0x7E,

                0x03, 0x02, 0x01, 0x03, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x0D, 0x07, 0x03, 0x00, 0x01, 0x00, 0x00, 0x00, 0x02, 0x06,

                0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00,

                0x09, 0x01, 0x00, 0x0A, 0xF3, 0x01, 0x01, 0xF0, 0x01, 0x22,

                0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7D, 0x01, 0x7D,

                0x01, 0x7D, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7C,

                0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7F,

                0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7E, 0x01, 0x7F,

                0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7C, 0x01, 0x7F, 0x01, 0x7F,

                0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7E, 0x01, 0x7F, 0x01, 0x7C,

                0x01, 0x7D, 0x01, 0x7B, 0x01, 0x7C, 0x01, 0x7F, 0x42, 0x80,

                0x20, 0x21, 0x01, 0x42, 0xB8, 0xBA, 0xE6, 0xC8, 0x7E, 0x21,

                0x02, 0x42, 0xE8, 0xFF, 0xFF, 0xFF, 0x01, 0x21, 0x03, 0x43,

                0x00, 0x00, 0x80, 0xFF, 0x21, 0x04, 0x43, 0x3E, 0xC0, 0xB6,

                0x48, 0x21, 0x05, 0x43, 0x00, 0x00, 0x00, 0x40, 0x21, 0x06,

                0x41, 0x79, 0x21, 0x07, 0x41, 0xF1, 0xFF, 0xFF, 0xFF, 0x00,

                0x21, 0x08, 0x41, 0xE5, 0xC9, 0x8E, 0xFF, 0x07, 0x21, 0x09,

                0x44, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xB0, 0x3C, 0x21,

                0x0A, 0x44, 0x00, 0x00, 0x00, 0x00, 0x80, 0x84, 0x2E, 0xC1,

                0x21, 0x0B, 0x44, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x10,

                0xC0, 0x21, 0x0C, 0x06, 0x00, 0x20, 0x0C, 0x20, 0x0C, 0xA0,

                0x21, 0x0D, 0x07, 0x00, 0x21, 0x0E, 0x21, 0x0F, 0x21, 0x10,

                0x21, 0x11, 0x21, 0x12, 0x21, 0x13, 0x21, 0x14, 0x21, 0x15,

                0x21, 0x16, 0x09, 0x00, 0x07, 0x00, 0x21, 0x17, 0x21, 0x18,

                0x21, 0x19, 0x21, 0x1A, 0x21, 0x1B, 0x21, 0x1C, 0x21, 0x1D,

                0x21, 0x1E, 0x21, 0x1F, 0x20, 0x01, 0xFD, 0x12, 0x21, 0x20,

                0x19, 0x44, 0x00, 0x00, 0x00, 0xE0, 0xFF, 0xFF, 0xAF, 0x41,

                0x21, 0x21, 0x20, 0x21, 0xAB, 0x21, 0x22, 0x0B, 0x0B,

            ])));
FuzzerInjectionPoint(85);
            v93.exports.w0(C38);
FuzzerInjectionPoint(86);
            let v96;
FuzzerInjectionPoint(87);
            try { v96 = v45.delete(v10, v45, v22, v45); } catch (e) {}
FuzzerInjectionPoint(88);
            [Float64Array,v96,this];
FuzzerInjectionPoint(89);
            const v99 = [v45,v3,Int8Array,[v45,v96,a36,this,v19],this];
FuzzerInjectionPoint(90);
            Symbol.toPrimitive;
FuzzerInjectionPoint(91);
            function F102(a104, a105) {
FuzzerInjectionPoint(92);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(93);
                this.g = a104;
FuzzerInjectionPoint(94);
            }
FuzzerInjectionPoint(95);
            a25[v99];
FuzzerInjectionPoint(96);
        },

        d: Float64Array,

        toString(a108, a109) {
FuzzerInjectionPoint(99);
        },

        p(a111, a112) {
FuzzerInjectionPoint(101);
            let v113 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(102);
        },

        8: v2,

        __proto__: a24,

        get b() {
FuzzerInjectionPoint(106);
            return this;
FuzzerInjectionPoint(107);
        },

        ...v18,

        b: 127,

        [a26]: Float64Array,

        e: v7,

        [Uint8Array]: Float64Array,

    };
FuzzerInjectionPoint(114);
    return v115;
FuzzerInjectionPoint(115);
}
FuzzerInjectionPoint(116);
f23(v18, v18, v10, v10);
FuzzerInjectionPoint(117);
class C117 {

}
FuzzerInjectionPoint(119);
try { C117.toString(); } catch (e) {}
FuzzerInjectionPoint(120);
-46305n | -46305n;
FuzzerInjectionPoint(121);
C117[-1] = -46305n;
FuzzerInjectionPoint(122);
let v121 = 0;
FuzzerInjectionPoint(123);
v121++;
FuzzerInjectionPoint(124);
let v123 = 5;
FuzzerInjectionPoint(125);
v123--;
FuzzerInjectionPoint(126);
~v123;
FuzzerInjectionPoint(127);
!(v121 < v123);
FuzzerInjectionPoint(128);
f23(v19, v18, v10, 127);
FuzzerInjectionPoint(129);
const v130 = f23(v22, v19, 127, 127)?.__lookupGetter__;
FuzzerInjectionPoint(130);
try { new v130(v10); } catch (e) {}
FuzzerInjectionPoint(131);
class C133 {

}
FuzzerInjectionPoint(133);
C133.b = C133;
FuzzerInjectionPoint(134);
class C134 extends C133 {

    n(a136, a137) {
FuzzerInjectionPoint(136);
    }

    set f(a139) {
FuzzerInjectionPoint(138);
    }

}
FuzzerInjectionPoint(140);
Math.expm1();
FuzzerInjectionPoint(141);
const t170 = "trimRight";
FuzzerInjectionPoint(142);
t170[v3] = Int32Array;
FuzzerInjectionPoint(143);
1000000.0 == 1000000.0;
FuzzerInjectionPoint(144);
const v145 = 1000000.0 >>> 1000000.0;
FuzzerInjectionPoint(145);
v145 >> v145;
FuzzerInjectionPoint(146);
Math.tanh(1000000.0);