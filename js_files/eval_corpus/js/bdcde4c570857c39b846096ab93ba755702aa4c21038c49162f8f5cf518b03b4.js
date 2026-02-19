
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(3);
FuzzerInjectionPoint(2);
const v4 = -4096;
FuzzerInjectionPoint(3);
v4 % v4;
FuzzerInjectionPoint(4);
const v7 = new Uint8Array(4096);
FuzzerInjectionPoint(5);
55 >> 55;
FuzzerInjectionPoint(6);
const v11 = new Float64Array(55);
FuzzerInjectionPoint(7);
const v12 = v11?.findLastIndex;
FuzzerInjectionPoint(8);
try { new v12(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(9);
function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(10);
    a15 % a15;
FuzzerInjectionPoint(11);
    -a17;
FuzzerInjectionPoint(12);
    a18 & a18;
FuzzerInjectionPoint(13);
    a17--;
FuzzerInjectionPoint(14);
    a18++;
FuzzerInjectionPoint(15);
    const v28 = {

        get d() {
FuzzerInjectionPoint(17);
            return a17;
FuzzerInjectionPoint(18);
        },

        b: 4096,

        233: a15,

        c: 55,

        [a17]: a16,

    };
FuzzerInjectionPoint(24);
    return v28;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v29 = f14(55, 4096, 3, 4096);
FuzzerInjectionPoint(27);
v29[233];
FuzzerInjectionPoint(28);
const v31 = f14(4096, 3, 3, 4096);
FuzzerInjectionPoint(29);
v31.b = v31;
FuzzerInjectionPoint(30);
const v32 = f14(55, 4096, 3, 3);
FuzzerInjectionPoint(31);
v32.b = v32;
FuzzerInjectionPoint(32);
let v34;
FuzzerInjectionPoint(33);
try { v34 = ("-1").trim(); } catch (e) {}
FuzzerInjectionPoint(34);
v34[1];
FuzzerInjectionPoint(35);
("12")[1];
FuzzerInjectionPoint(36);
try { ("function").padEnd("536870887"); } catch (e) {}
FuzzerInjectionPoint(37);
try { ("n").trim(); } catch (e) {}
FuzzerInjectionPoint(38);
function f44(a45, a46) {
FuzzerInjectionPoint(39);
    a45 ?? a45;
FuzzerInjectionPoint(40);
    a46 ?? a46;
FuzzerInjectionPoint(41);
    a45 ?? a45;
FuzzerInjectionPoint(42);
    const v50 = a46 ?? a46;
FuzzerInjectionPoint(43);
    v50 ?? v50;
FuzzerInjectionPoint(44);
    const v55 = {

        toString(a53, a54) {
FuzzerInjectionPoint(46);
            this.d = this;
FuzzerInjectionPoint(47);
            a53[1242] = a53;
FuzzerInjectionPoint(48);
        },

        __proto__: "n",

        d: "maxByteLength",

        a: "536870887",

        ["function"]: a46,

        f: a46,

        g: "12",

        e: "function",

        h: "536870887",

    };
FuzzerInjectionPoint(58);
    return v55;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
f44();
FuzzerInjectionPoint(61);
const v57 = f44();
FuzzerInjectionPoint(62);
v57.a = v57;
FuzzerInjectionPoint(63);
try { v57.toString(v7, "-1"); } catch (e) {}
FuzzerInjectionPoint(64);
f44();
FuzzerInjectionPoint(65);
const v62 = new Uint32Array();
FuzzerInjectionPoint(66);
let v63 = 64;
FuzzerInjectionPoint(67);
v63--;
FuzzerInjectionPoint(68);
Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(69);
new Int32Array();
FuzzerInjectionPoint(70);
try { new Int16Array(v29, v29, v62); } catch (e) {}
FuzzerInjectionPoint(71);
const v70 = new Int16Array();
FuzzerInjectionPoint(72);
try { v70.entries(); } catch (e) {}
FuzzerInjectionPoint(73);
const v73 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01,

    0x04, 0x03, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(79);
v73.exports;
FuzzerInjectionPoint(80);
const v79 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x02, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x02, 0x7C,

    0x7C, 0x00, 0x02, 0x18, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x34, 0x34, 0x00, 0x00, 0x03, 0x01,

    0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A, 0x05, 0x03, 0x01,

    0x00, 0x08, 0x0D, 0x03, 0x01, 0x00, 0x01, 0x06, 0x09, 0x01,

    0x7D, 0x00, 0x43, 0x24, 0x3A, 0x0F, 0x3F, 0x0B, 0x07, 0x0D,

    0x02, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x03, 0x77, 0x74,

    0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00, 0x41, 0x00,

    0x0B, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0A, 0x01,

    0x00,

])),

{ imports: {

    import_0_v44: f44,

} });
FuzzerInjectionPoint(97);
try { v79.constructor(v79); } catch (e) {}