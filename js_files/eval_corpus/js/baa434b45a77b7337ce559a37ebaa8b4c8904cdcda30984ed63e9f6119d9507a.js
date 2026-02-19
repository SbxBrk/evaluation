
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function f2() {
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        const v3 = {

            apply: f1,

            call: f2,

            defineProperty: f1,

            deleteProperty: f0,

            get: f0,

            getOwnPropertyDescriptor: f1,

            getPrototypeOf: f2,

            has: f0,

            ownKeys: f1,

            set: f1,

            setPrototypeOf: f1,

        };
FuzzerInjectionPoint(21);
        new Proxy(f0, v3);
FuzzerInjectionPoint(22);
        new f2();
FuzzerInjectionPoint(23);
    } catch(e7) {
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    const v14 = {

        d: 65536,

        ..."match",

        0: -48957,

        h: 65536,

        f: f0,

        get e() {
FuzzerInjectionPoint(32);
            try {
FuzzerInjectionPoint(33);
                this.toString(this, this, -48957);
FuzzerInjectionPoint(34);
            } catch(e13) {
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            return "match";
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    return v14;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f0();
FuzzerInjectionPoint(42);
const v16 = f0();
FuzzerInjectionPoint(43);
const v17 = f0();
FuzzerInjectionPoint(44);
new Uint32Array(65);
FuzzerInjectionPoint(45);
new Uint16Array(256);
FuzzerInjectionPoint(46);
let v29;
FuzzerInjectionPoint(47);
try {
FuzzerInjectionPoint(48);
const t0 = 1000;
FuzzerInjectionPoint(49);
v29 = t0(1000, v17, -2147483648, 1000, -9223372036854775807);
FuzzerInjectionPoint(50);
} catch (e) {}
FuzzerInjectionPoint(51);
const v30 = ("message").match(v29);
FuzzerInjectionPoint(52);
try { v30(v29, v17, v17); } catch (e) {}
FuzzerInjectionPoint(53);
function F32(a34, a35) {
FuzzerInjectionPoint(54);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(55);
    this.h = "message";
FuzzerInjectionPoint(56);
    this.d = v16;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
const v36 = new F32(-9223372036854775807, v16);
FuzzerInjectionPoint(59);
const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x16,

    0x02, 0x60, 0x08, 0x7D, 0x7D, 0x7C, 0x7F, 0x7D, 0x7D, 0x7F,

    0x7F, 0x00, 0x60, 0x07, 0x7D, 0x7C, 0x7C, 0x7D, 0x7D, 0x7C,

    0x7D, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03,

    0x01, 0x00, 0x03, 0x0D, 0x05, 0x02, 0x00, 0x00, 0x00, 0x01,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(68);
v40.exports;
FuzzerInjectionPoint(69);
new F32(256, v36);
FuzzerInjectionPoint(70);
new F32(-2147483648, v16);
FuzzerInjectionPoint(71);
new Uint16Array(1);
FuzzerInjectionPoint(72);
const v45 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(73);
v30 | "23967842";
FuzzerInjectionPoint(74);
class C48 {

}
FuzzerInjectionPoint(76);
class C50 {

}
FuzzerInjectionPoint(78);
try { C50.apply(C50, -716259.5937717059); } catch (e) {}
FuzzerInjectionPoint(79);
const v52 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(80);
const v53 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(81);
const v54 = [v53,v52,v53];
FuzzerInjectionPoint(82);
const v55 = [v52,v52,v54,v53,v54];
FuzzerInjectionPoint(83);
function f56(a57, a58) {
FuzzerInjectionPoint(84);
    const v61 = {

        set g(a60) {
FuzzerInjectionPoint(86);
        },

        h: a57,

        b: a58,

    };
FuzzerInjectionPoint(90);
    return a58;
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
const v62 = [v55,v45];
FuzzerInjectionPoint(93);
new Int8Array(65535);
FuzzerInjectionPoint(94);
new Int8Array(257);
FuzzerInjectionPoint(95);
function f71() {
FuzzerInjectionPoint(96);
    const v76 = {

        [0.0](a74, a75) {
FuzzerInjectionPoint(98);
        },

    };
FuzzerInjectionPoint(100);
    return v76;
FuzzerInjectionPoint(101);
}
FuzzerInjectionPoint(102);
const v77 = new Uint32Array(16);
FuzzerInjectionPoint(103);
v77[2418] &&= 65535;
FuzzerInjectionPoint(104);
class C78 {

    [v62] = 129;

}