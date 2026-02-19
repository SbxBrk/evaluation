
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #toString(a5) {
FuzzerInjectionPoint(3);
        return "bigint";
FuzzerInjectionPoint(4);
    }

    static #b;

    #d = 5;

    static 7;

    b;

}
FuzzerInjectionPoint(10);
new C3();
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
let v12 = 9;
FuzzerInjectionPoint(14);
new Float64Array(v12);
FuzzerInjectionPoint(15);
new BigUint64Array(128);
FuzzerInjectionPoint(16);
let v18 = 459;
FuzzerInjectionPoint(17);
v12 <<= 6232;
FuzzerInjectionPoint(18);
const v23 = new BigUint64Array(v18);
FuzzerInjectionPoint(19);
const v26 = new Array(8);
FuzzerInjectionPoint(20);
let v28 = 9007199254740992;
FuzzerInjectionPoint(21);
function F32(a34, a35) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    a35 << a35;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v37 = new F32(1e-15, 127n);
FuzzerInjectionPoint(26);
try {
FuzzerInjectionPoint(27);
    v37.trimEnd();
FuzzerInjectionPoint(28);
} catch(e39) {
FuzzerInjectionPoint(29);
    e39.stack;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
function F42(a44, a45, a46) {
FuzzerInjectionPoint(32);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
    a46--;
FuzzerInjectionPoint(34);
    ([Float32Array]).flat().fill(a46);
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
new F42(Float32Array, v37, v37);
FuzzerInjectionPoint(37);
!556.780688851456;
FuzzerInjectionPoint(38);
Math.abs(v18++);
FuzzerInjectionPoint(39);
++v28;
FuzzerInjectionPoint(40);
try { v26.findIndex(v26); } catch (e) {}
FuzzerInjectionPoint(41);
class C60 {

}
FuzzerInjectionPoint(43);
C60.name = C60;
FuzzerInjectionPoint(44);
const v61 = C60.__proto__;
FuzzerInjectionPoint(45);
v61.d = v61;
FuzzerInjectionPoint(46);
const v63 = new BigInt64Array();
FuzzerInjectionPoint(47);
const v66 = new Int32Array();
FuzzerInjectionPoint(48);
function f67(a68, a69, a70) {
FuzzerInjectionPoint(49);
    a68 >> a68;
FuzzerInjectionPoint(50);
    a69 / a69;
FuzzerInjectionPoint(51);
    a68 <= a68;
FuzzerInjectionPoint(52);
    a70--;
FuzzerInjectionPoint(53);
    const v78 = {

        [a68](a76, a77) {
FuzzerInjectionPoint(55);
        },

        f: a69,

        [4]: a70,

        __proto__: v63,

        d: a70,

        ...v66,

    };
FuzzerInjectionPoint(62);
    return v78;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
f67();
FuzzerInjectionPoint(65);
v61();
FuzzerInjectionPoint(66);
new Map();
FuzzerInjectionPoint(67);
const t66 = "-9223372036854775807";
FuzzerInjectionPoint(68);
t66[v23] = v12;
FuzzerInjectionPoint(69);
try { C60.keyFor(8, v12, Array, v12); } catch (e) {}
FuzzerInjectionPoint(70);
Symbol.toPrimitive;
FuzzerInjectionPoint(71);
const v87 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(77);
const v91 = {

    set a(a90) {
FuzzerInjectionPoint(79);
    },

};
FuzzerInjectionPoint(81);
let v92 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(82);
v92 &= v92;
FuzzerInjectionPoint(83);
const v109 = {

    [5](a95) {
FuzzerInjectionPoint(85);
    },

    c: v26,

    get g() {
FuzzerInjectionPoint(88);
        const v98 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(89);
        function f100(a101, a102) {
FuzzerInjectionPoint(90);
            Object.defineProperty(a101, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(91);
            const v103 = { __proto__: 122 };
FuzzerInjectionPoint(92);
        }
FuzzerInjectionPoint(93);
        f100(v98);
FuzzerInjectionPoint(94);
        Math.log();
FuzzerInjectionPoint(95);
    },

    type: "minor",

};
FuzzerInjectionPoint(98);
gc(v109);
FuzzerInjectionPoint(99);
for (let v111 = 0; v111 < 5; v111++) {
FuzzerInjectionPoint(100);
    function f112() {
FuzzerInjectionPoint(101);
        return f112;
FuzzerInjectionPoint(102);
    }
FuzzerInjectionPoint(103);
    f112.arguments;
FuzzerInjectionPoint(104);
}