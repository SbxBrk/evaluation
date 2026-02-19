
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [64,-2147483647,-65536];
FuzzerInjectionPoint(2);
const v1 = [1073741823,4294967295,9007199254740991,-31443,-2,-4,-952994516,536870888,-6649];
FuzzerInjectionPoint(3);
const v2 = [9,4294967297,-1024];
FuzzerInjectionPoint(4);
Math.sin();
FuzzerInjectionPoint(5);
const t3 = "callee";
FuzzerInjectionPoint(6);
t3[1] = "callee";
FuzzerInjectionPoint(7);
Symbol.iterator;
FuzzerInjectionPoint(8);
class C10 {

    constructor(a12, a13, a14, a15) {
FuzzerInjectionPoint(10);
        a15.__proto__ = this;
FuzzerInjectionPoint(11);
        function f16() {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

    [v0];

    5 = "callee";

    e = v2;

    a;

    [v1] = "race";

    f;

}
FuzzerInjectionPoint(21);
let v17 = new C10(v0, "object", v0, "callee");
FuzzerInjectionPoint(22);
const v18 = new C10(v2, "race", v2, "object");
FuzzerInjectionPoint(23);
const v19 = new C10(v1, "race", v2, "callee");
FuzzerInjectionPoint(24);
function f20(a21, a22, a23, a24) {
FuzzerInjectionPoint(25);
    const v38 = {

        m(a26, a27) {
FuzzerInjectionPoint(27);
            v17 = a27;
FuzzerInjectionPoint(28);
            Object.defineProperty(arguments, 4, { enumerable: true, value: a21 });
FuzzerInjectionPoint(29);
            512 / 512;
FuzzerInjectionPoint(30);
            const v32 = Array(Array);
FuzzerInjectionPoint(31);
            function f33(a34, a35) {
FuzzerInjectionPoint(32);
                return { __proto__: v32 };
FuzzerInjectionPoint(33);
            }
FuzzerInjectionPoint(34);
            const t7 = "callee";
FuzzerInjectionPoint(35);
            t7[2147483647] = arguments;
FuzzerInjectionPoint(36);
            a21[a24];
FuzzerInjectionPoint(37);
            return this;
FuzzerInjectionPoint(38);
        },

        g: C10,

        [v19]: "object",

        f: v18,

        ...v17,

    };
FuzzerInjectionPoint(44);
    return v38;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f20("race", f20("race", f20("race", C10, C10, "race"), v18, "race"), C10, "race");
FuzzerInjectionPoint(47);
const v42 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(48);
const v43 = [-16787,-1098236850];
FuzzerInjectionPoint(49);
const v45 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x01, 0x60, 0x08, 0x7E, 0x7E, 0x7F, 0x7E, 0x7C, 0x7E, 0x7E,

    0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01,

    0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(56);
function f48(a49, a50, a51, a52) {
FuzzerInjectionPoint(57);
    const v55 = {

        h: "string",

        [a49]: "string",

        set d(a54) {
FuzzerInjectionPoint(61);
        },

    };
FuzzerInjectionPoint(63);
    return v55;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
const v56 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(66);
function F57(a59, a60) {
FuzzerInjectionPoint(67);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(68);
    function f61() {
FuzzerInjectionPoint(69);
        let v62 = -2147483649;
FuzzerInjectionPoint(70);
        const v68 = {

            e: v62,

            m(a66, a67) {
FuzzerInjectionPoint(73);
                [v62,,a67] = 512;
FuzzerInjectionPoint(74);
                return a66;
FuzzerInjectionPoint(75);
            },

            [512]: 60676,

        };
FuzzerInjectionPoint(78);
        return v62;
FuzzerInjectionPoint(79);
    }
FuzzerInjectionPoint(80);
    f61();
FuzzerInjectionPoint(81);
    this.f = a59;
FuzzerInjectionPoint(82);
    this.g = a59;
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
new F57(v43, v42);
FuzzerInjectionPoint(85);
new F57(v42, v42);
FuzzerInjectionPoint(86);
const v72 = new F57(v42, v42);
FuzzerInjectionPoint(87);
([]).fill();
FuzzerInjectionPoint(88);
const v80 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(89);
const v89 = {

    m(a82, a83, a84) {
FuzzerInjectionPoint(91);
        for (const v85 of a84) {
FuzzerInjectionPoint(92);
        }
FuzzerInjectionPoint(93);
        Array(62);
FuzzerInjectionPoint(94);
        return v80;
FuzzerInjectionPoint(95);
    },

};
FuzzerInjectionPoint(97);
[v72,v43,v42,-207.33561035990272,v56];
FuzzerInjectionPoint(98);
[-207.33561035990272,v43];
FuzzerInjectionPoint(99);
const v95 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(107);
v95.exports;
FuzzerInjectionPoint(108);
try { new BigUint64Array(Float32Array); } catch (e) {}
FuzzerInjectionPoint(109);
new ArrayBuffer();
FuzzerInjectionPoint(110);
gc();