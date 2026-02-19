
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    6.384158632160421 == 6.384158632160421;
FuzzerInjectionPoint(3);
    const v17 = {

        e: 570589.2885451249,

        p(a6) {
FuzzerInjectionPoint(6);
            super.b;
FuzzerInjectionPoint(7);
            return a6;
FuzzerInjectionPoint(8);
        },

        set h(a9) {
FuzzerInjectionPoint(10);
            function f10(a11, a12) {
FuzzerInjectionPoint(11);
                return { g: 261828.07257990353 };
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f10(261828.07257990353, 261828.07257990353);
FuzzerInjectionPoint(14);
            f10(261828.07257990353, 6.384158632160421);
FuzzerInjectionPoint(15);
            f10(261828.07257990353, 570589.2885451249);
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v17;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = f0();
FuzzerInjectionPoint(21);
const v19 = f0();
FuzzerInjectionPoint(22);
const v20 = f0();
FuzzerInjectionPoint(23);
function f21() {
FuzzerInjectionPoint(24);
    return v20;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
function f22() {
FuzzerInjectionPoint(27);
    return v18;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f22.prototype;
FuzzerInjectionPoint(30);
function f24(a25, a26) {
FuzzerInjectionPoint(31);
    a25.h = a25;
FuzzerInjectionPoint(32);
    const v39 = {

        ...a25,

        c: v19,

        __proto__: v18,

        [a26]: v19,

        h: a26,

        ...a26,

        1024: v18,

        e: a26,

        [a26](a28, a29, a30) {
FuzzerInjectionPoint(42);
            let v31 = 0;
FuzzerInjectionPoint(43);
            while (v31 < 2) {
FuzzerInjectionPoint(44);
                --a28;
FuzzerInjectionPoint(45);
                for (let v35 = 0; v35 < 32; v35++) {
FuzzerInjectionPoint(46);
                    this["p" + v35] = v35;
FuzzerInjectionPoint(47);
                }
FuzzerInjectionPoint(48);
                v31++;
FuzzerInjectionPoint(49);
            }
FuzzerInjectionPoint(50);
            return a30;
FuzzerInjectionPoint(51);
        },

    };
FuzzerInjectionPoint(53);
    a26.toString().fixed();
FuzzerInjectionPoint(54);
    f22();
FuzzerInjectionPoint(55);
    const v45 = new BigInt64Array(257);
FuzzerInjectionPoint(56);
    try { Float32Array.from(v45); } catch (e) {}
FuzzerInjectionPoint(57);
    return v39;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
const v48 = f24(v19, v19);
FuzzerInjectionPoint(60);
const v49 = f24(v48, f21);
FuzzerInjectionPoint(61);
try { v49.h(); } catch (e) {}
FuzzerInjectionPoint(62);
const v51 = f24(v19, v48);
FuzzerInjectionPoint(63);
v51.e;
FuzzerInjectionPoint(64);
function f53(a54, a55, a56) {
FuzzerInjectionPoint(65);
    try { a55(); } catch (e) {}
FuzzerInjectionPoint(66);
    const v67 = {

        g: v18,

        set c(a59) {
FuzzerInjectionPoint(69);
            function f60(a61, a62) {
FuzzerInjectionPoint(70);
                a62 instanceof a61;
FuzzerInjectionPoint(71);
                for (let v64 = 0; v64 < 100; v64++) {
FuzzerInjectionPoint(72);
                    f0();
FuzzerInjectionPoint(73);
                }
FuzzerInjectionPoint(74);
                return this;
FuzzerInjectionPoint(75);
            }
FuzzerInjectionPoint(76);
            f60(f24, v20);
FuzzerInjectionPoint(77);
        },

        3: a55,

        c: v20,

        constructor: v19,

        [f0]: v19,

    };
FuzzerInjectionPoint(83);
    return v67;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
Object.defineProperty(v19, f22, { writable: true, enumerable: true, value: f22 });
FuzzerInjectionPoint(86);
let v68;
FuzzerInjectionPoint(87);
try { v68 = v48.o(v51, f22, v18, v48); } catch (e) {}
FuzzerInjectionPoint(88);
let v69;
FuzzerInjectionPoint(89);
try { v69 = v48.getOwnPropertyDescriptor(v20, f21, v68); } catch (e) {}
FuzzerInjectionPoint(90);
v19["p"](v48, "p", v69, f24);
FuzzerInjectionPoint(91);
f53.length;
FuzzerInjectionPoint(92);
f53(f21, f0, v49);
FuzzerInjectionPoint(93);
const v74 = f53(f0, f22, v48);
FuzzerInjectionPoint(94);
v74[3] = v74;
FuzzerInjectionPoint(95);
f53(f21, f21, v49);
FuzzerInjectionPoint(96);
let v81;
FuzzerInjectionPoint(97);
try { v81 = new Uint8Array(Uint8Array, f24, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(98);
const v84 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(104);
v84.d = v84;
FuzzerInjectionPoint(105);
let v85;
FuzzerInjectionPoint(106);
try { v85 = v84(); } catch (e) {}
FuzzerInjectionPoint(107);
v85 ?? v85;
FuzzerInjectionPoint(108);
try { ("species").blink(); } catch (e) {}
FuzzerInjectionPoint(109);
const v92 = new ArrayBuffer();
FuzzerInjectionPoint(110);
new DataView(v92, 0);
FuzzerInjectionPoint(111);
function F96(a98, a99, a100, a101) {
FuzzerInjectionPoint(112);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(113);
    let v102;
FuzzerInjectionPoint(114);
    try { v102 = this.constructor(f21, f21, v49, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(115);
    a98 ?? a98;
FuzzerInjectionPoint(116);
    function f105() {
FuzzerInjectionPoint(117);
        for (let v106 = 0; v106 < 5; v106++) {
FuzzerInjectionPoint(118);
            const v107 = v106 ** v106;
FuzzerInjectionPoint(119);
            const v108 = v107 != v107;
FuzzerInjectionPoint(120);
            v108 && v108;
FuzzerInjectionPoint(121);
            const v110 = v108 || v108;
FuzzerInjectionPoint(122);
            v110 && v110;
FuzzerInjectionPoint(123);
            ~2371;
FuzzerInjectionPoint(124);
            -4294967295 / -4294967295;
FuzzerInjectionPoint(125);
            try { new v102(0, a101, v81, -39829, ..."maxByteLength"); } catch (e) {}
FuzzerInjectionPoint(126);
            const v129 = new SharedArrayBuffer(1000, { maxByteLength: 1000 });
FuzzerInjectionPoint(127);
            new Uint8ClampedArray(v129);
FuzzerInjectionPoint(128);
            class C132 {

                static #valueOf(a134) {
FuzzerInjectionPoint(130);
                    eval();
FuzzerInjectionPoint(131);
                    ("").startsWith("mpHN", 16);
FuzzerInjectionPoint(132);
                }

            }
FuzzerInjectionPoint(134);
            -980227308n * -980227308n;
FuzzerInjectionPoint(135);
            -3.0 / -3.0;
FuzzerInjectionPoint(136);
            undefined ?? undefined;
FuzzerInjectionPoint(137);
            1 + 1;
FuzzerInjectionPoint(138);
            9 >>> 9;
FuzzerInjectionPoint(139);
        }
FuzzerInjectionPoint(140);
    }
FuzzerInjectionPoint(141);
    f105();
FuzzerInjectionPoint(142);
}
FuzzerInjectionPoint(143);
const v166 = new F96();
FuzzerInjectionPoint(144);
const v167 = v166?.constructor;
FuzzerInjectionPoint(145);
try { new v167(12n, "species", v19, 12n); } catch (e) {}