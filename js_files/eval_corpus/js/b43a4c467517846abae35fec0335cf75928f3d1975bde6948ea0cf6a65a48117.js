
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends f0 {

    get f() {
FuzzerInjectionPoint(6);
        const v4 = %WasmArray();
FuzzerInjectionPoint(7);
        [1000000000.0,9.813387548367196,7.448506013523706e+307,NaN,-5.0,-1.771852284556283e+308,-4.0,2.220446049250313e-16,9.872759625696553,691304.2587167448];
FuzzerInjectionPoint(8);
        [NaN,-590.9533548413801];
FuzzerInjectionPoint(9);
        return C2;
FuzzerInjectionPoint(10);
        const v11 = {

            p(a8, a9) {
FuzzerInjectionPoint(12);
                let v10 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(13);
                return this;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
    }

    static set c(a13) {
FuzzerInjectionPoint(18);
        f0[2] = 9007199254740991n;
FuzzerInjectionPoint(19);
        super.a = this;
FuzzerInjectionPoint(20);
        function F14(a16, a17, a18) {
FuzzerInjectionPoint(21);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
const v19 = new C2();
FuzzerInjectionPoint(26);
new C2();
FuzzerInjectionPoint(27);
const v21 = new C2();
FuzzerInjectionPoint(28);
[9007199254740991n,v21];
FuzzerInjectionPoint(29);
const v23 = [v19];
FuzzerInjectionPoint(30);
const v24 = [v23,v23,f0];
FuzzerInjectionPoint(31);
try {
FuzzerInjectionPoint(32);
} catch(e25) {
FuzzerInjectionPoint(33);
    const t32 = e25.constructor;
FuzzerInjectionPoint(34);
    t32();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
[] = v24;
FuzzerInjectionPoint(37);
new WeakSet();
FuzzerInjectionPoint(38);
const v32 = ["function",1000000000000.0,"function"];
FuzzerInjectionPoint(39);
const v33 = { arguments: v32 };
FuzzerInjectionPoint(40);
class C35 {

    #toString(a37) {
FuzzerInjectionPoint(42);
        function f38() {
FuzzerInjectionPoint(43);
            return f38;
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
    }

    static #b;

    #d = 5;

    static 7;

    b;

}
FuzzerInjectionPoint(51);
new C35();
FuzzerInjectionPoint(52);
new C35();
FuzzerInjectionPoint(53);
new C35();
FuzzerInjectionPoint(54);
let v42 = 9;
FuzzerInjectionPoint(55);
new Float64Array();
FuzzerInjectionPoint(56);
new BigUint64Array(128);
FuzzerInjectionPoint(57);
let v48 = 459;
FuzzerInjectionPoint(58);
v42 <<= 6232;
FuzzerInjectionPoint(59);
const v50 = new BigUint64Array(v48);
FuzzerInjectionPoint(60);
const v53 = Array(8);
FuzzerInjectionPoint(61);
let v55 = 9007199254740992;
FuzzerInjectionPoint(62);
function F59(a61, a62) {
FuzzerInjectionPoint(63);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
const v63 = new F59(1e-15, 127n);
FuzzerInjectionPoint(66);
try {
FuzzerInjectionPoint(67);
    v63.trimEnd();
FuzzerInjectionPoint(68);
} catch(e65) {
FuzzerInjectionPoint(69);
    e65.stack;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
function F68(a70, a71, a72) {
FuzzerInjectionPoint(72);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
new F68(Float32Array, v63, v63);
FuzzerInjectionPoint(75);
!556.780688851456;
FuzzerInjectionPoint(76);
v48++;
FuzzerInjectionPoint(77);
Math.abs();
FuzzerInjectionPoint(78);
++v55;
FuzzerInjectionPoint(79);
try { v53.findIndex(v53); } catch (e) {}
FuzzerInjectionPoint(80);
class C80 {

}
FuzzerInjectionPoint(82);
C80.name = C80;
FuzzerInjectionPoint(83);
const v81 = C80.__proto__;
FuzzerInjectionPoint(84);
v81.d = v81;
FuzzerInjectionPoint(85);
const v83 = new BigInt64Array();
FuzzerInjectionPoint(86);
const v85 = new Int32Array();
FuzzerInjectionPoint(87);
function f86(a87, a88, a89) {
FuzzerInjectionPoint(88);
    const v93 = {

        [a87](a91, a92) {
FuzzerInjectionPoint(90);
        },

        __proto__: v83,

        ...v85,

    };
FuzzerInjectionPoint(94);
    return v93;
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
f86();
FuzzerInjectionPoint(97);
v81();
FuzzerInjectionPoint(98);
new Map();
FuzzerInjectionPoint(99);
const t98 = "-9223372036854775807";
FuzzerInjectionPoint(100);
t98[v50] = v42;
FuzzerInjectionPoint(101);
try { C80.keyFor(8, v42, Array, v42); } catch (e) {}
FuzzerInjectionPoint(102);
Symbol.toPrimitive;
FuzzerInjectionPoint(103);
const v101 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(109);
const v104 = {

    set a(a103) {
FuzzerInjectionPoint(111);
    },

};
FuzzerInjectionPoint(113);
let v105 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(114);
v105 &= v105;