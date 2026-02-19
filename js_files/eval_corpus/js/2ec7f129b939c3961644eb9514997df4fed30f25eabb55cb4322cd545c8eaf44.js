
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    get b() {
FuzzerInjectionPoint(3);
        this.valueOf = 1024;
FuzzerInjectionPoint(4);
        const v6 = Symbol.iterator;
FuzzerInjectionPoint(5);
        const v15 = {

            [v6]() {
FuzzerInjectionPoint(7);
                let v8 = 10;
FuzzerInjectionPoint(8);
                const v14 = {

                    next() {
FuzzerInjectionPoint(10);
                        v8--;
FuzzerInjectionPoint(11);
                        const v12 = v8 == 0;
FuzzerInjectionPoint(12);
                        return { done: v12, value: v8 };
FuzzerInjectionPoint(13);
                    },

                };
FuzzerInjectionPoint(15);
                return v14;
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        return v15;
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C3();
FuzzerInjectionPoint(22);
new C3();
FuzzerInjectionPoint(23);
new C3();
FuzzerInjectionPoint(24);
new WeakMap();
FuzzerInjectionPoint(25);
function f24() {
FuzzerInjectionPoint(26);
    function f25() {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f26() {
FuzzerInjectionPoint(29);
        return f25;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    try { ("match").trim(); } catch (e) {}
FuzzerInjectionPoint(32);
    65536 >>> 65536;
FuzzerInjectionPoint(33);
    const v32 = { ..."match", 0: -48957, h: 65536, f: f24 };
FuzzerInjectionPoint(34);
    v32[4] = v32;
FuzzerInjectionPoint(35);
    return v32;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f24();
FuzzerInjectionPoint(38);
const v34 = f24();
FuzzerInjectionPoint(39);
v34[4] = v34;
FuzzerInjectionPoint(40);
const v35 = f24();
FuzzerInjectionPoint(41);
new Uint32Array(65);
FuzzerInjectionPoint(42);
let v44 = -2147483648;
FuzzerInjectionPoint(43);
v44--;
FuzzerInjectionPoint(44);
try {
FuzzerInjectionPoint(45);
const t0 = 1000;
FuzzerInjectionPoint(46);
t0(1000, v35, v44, 1000, -9223372036854775807);
FuzzerInjectionPoint(47);
} catch (e) {}
FuzzerInjectionPoint(48);
const v48 = ("message").match();
FuzzerInjectionPoint(49);
function F49(a51, a52) {
FuzzerInjectionPoint(50);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(51);
    a51 & a51;
FuzzerInjectionPoint(52);
    a52[4] = a52;
FuzzerInjectionPoint(53);
    this.h = "message";
FuzzerInjectionPoint(54);
    this.d = v34;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
const v54 = new F49(-9223372036854775807, v34);
FuzzerInjectionPoint(57);
const v58 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x16,

    0x02, 0x60, 0x08, 0x7D, 0x7D, 0x7C, 0x7F, 0x7D, 0x7D, 0x7F,

    0x7F, 0x00, 0x60, 0x07, 0x7D, 0x7C, 0x7C, 0x7D, 0x7D, 0x7C,

    0x7D, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03,

    0x01, 0x00, 0x03, 0x0D, 0x05, 0x02, 0x00, 0x00, 0x00, 0x01,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(66);
const v59 = v58.exports;
FuzzerInjectionPoint(67);
v59.h = v59;
FuzzerInjectionPoint(68);
new F49(256, v54);
FuzzerInjectionPoint(69);
const v61 = new F49(v44, v34);
FuzzerInjectionPoint(70);
const v62 = v61?.constructor;
FuzzerInjectionPoint(71);
try { new v62("message", f24); } catch (e) {}
FuzzerInjectionPoint(72);
new Uint16Array(1);
FuzzerInjectionPoint(73);
const v65 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(74);
try { ("23967842").trimEnd(); } catch (e) {}
FuzzerInjectionPoint(75);
v48 | "23967842";
FuzzerInjectionPoint(76);
class C69 {

}
FuzzerInjectionPoint(78);
C69.prototype = C69;
FuzzerInjectionPoint(79);
-716259.5937717059 + -716259.5937717059;
FuzzerInjectionPoint(80);
class C72 {

}
FuzzerInjectionPoint(82);
try { C72.toString(); } catch (e) {}
FuzzerInjectionPoint(83);
let v74;
FuzzerInjectionPoint(84);
try { v74 = C72.apply(C72, -716259.5937717059); } catch (e) {}
FuzzerInjectionPoint(85);
v74 ?? v74;
FuzzerInjectionPoint(86);
const v76 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(87);
const v77 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(88);
const v78 = [v77,v76,v77];
FuzzerInjectionPoint(89);
const v79 = [v76,v76,v78,v77,v78];
FuzzerInjectionPoint(90);
function f80(a81, a82) {
FuzzerInjectionPoint(91);
    const v85 = {

        set g(a84) {
FuzzerInjectionPoint(93);
        },

        h: a81,

        b: a82,

    };
FuzzerInjectionPoint(97);
    return a82;
FuzzerInjectionPoint(98);
}
FuzzerInjectionPoint(99);
try { f80(v48, -19810); } catch (e) {}
FuzzerInjectionPoint(100);
const v87 = [v79,v65];
FuzzerInjectionPoint(101);
try { v87.reverse(); } catch (e) {}
FuzzerInjectionPoint(102);
new Int8Array(65535);
FuzzerInjectionPoint(103);
new Int8Array(257, 1000, 65535);
FuzzerInjectionPoint(104);
function f96() {
FuzzerInjectionPoint(105);
    const v101 = {

        [0.0](a99, a100) {
FuzzerInjectionPoint(107);
        },

    };
FuzzerInjectionPoint(109);
}
FuzzerInjectionPoint(110);
class C102 {

}
FuzzerInjectionPoint(112);
try { new C102(); } catch (e) {}