
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 8094;
FuzzerInjectionPoint(4);
    this.d = 8094;
FuzzerInjectionPoint(5);
    this.c = 8094;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F0();
FuzzerInjectionPoint(8);
const v4 = new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(12);
        var g = a8;
FuzzerInjectionPoint(13);
        v3[Symbol.unscopables];
FuzzerInjectionPoint(14);
    }

    #d;

    10 = v4;

    [F0] = v3;

    static [F0];

}
FuzzerInjectionPoint(20);
const v14 = new C6(v5, v5);
FuzzerInjectionPoint(21);
const v15 = new C6(v14, v14);
FuzzerInjectionPoint(22);
new C6(v14, v3);
FuzzerInjectionPoint(23);
class C17 {

    f;

    #o(a19, a20, a21) {
FuzzerInjectionPoint(26);
        v4 ?? a19;
FuzzerInjectionPoint(27);
        let v23 = v14.__proto__;
FuzzerInjectionPoint(28);
        super[this] = v23;
FuzzerInjectionPoint(29);
        return v23 **= a20;
FuzzerInjectionPoint(30);
    }

    static e = v3;

    [v15] = v4;

}
FuzzerInjectionPoint(34);
new C17();
FuzzerInjectionPoint(35);
new C17();
FuzzerInjectionPoint(36);
new C17();
FuzzerInjectionPoint(37);
const v30 = [-969925.3654933245,1.0,1000000000.0,-316259.3053902319,1e-15,7.283511661270154];
FuzzerInjectionPoint(38);
function f31() {
FuzzerInjectionPoint(39);
    let v32 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(40);
    v32--;
FuzzerInjectionPoint(41);
    return -49445;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const v35 = Symbol.toPrimitive;
FuzzerInjectionPoint(44);
Object.defineProperty(v30, v35, { enumerable: true, value: f31 });
FuzzerInjectionPoint(45);
let v36 = [-949.6080693836228,-6.477964168972774,1000000000.0,-1e-15,Infinity,1.7976931348623157e+308];
FuzzerInjectionPoint(46);
[-Infinity,-Infinity,1000000.0,1.4294515788804321e+308,-1.0,0.0];
FuzzerInjectionPoint(47);
class C41 {

    static {
FuzzerInjectionPoint(49);
        try { new this(); } catch (e) {}
FuzzerInjectionPoint(50);
        v36 = this;
FuzzerInjectionPoint(51);
        new Proxy(v36, {});
FuzzerInjectionPoint(52);
    }

    #c = 16;

    5 = 1073741825n;

    89;

    static [v30];

}
FuzzerInjectionPoint(58);
const v47 = new C41();
FuzzerInjectionPoint(59);
new C41();
FuzzerInjectionPoint(60);
new C41();
FuzzerInjectionPoint(61);
class C51 {

    a = v47;

    b = v35;

}
FuzzerInjectionPoint(65);
let v52 = new C51();
FuzzerInjectionPoint(66);
Math.min(v52 = v47);
FuzzerInjectionPoint(67);
Math.acos(v52);
FuzzerInjectionPoint(68);
-2147483649 << v52;
FuzzerInjectionPoint(69);
const v59 = -v52;
FuzzerInjectionPoint(70);
new C51();
FuzzerInjectionPoint(71);
new C51();
FuzzerInjectionPoint(72);
const v63 = new Int16Array(8);
FuzzerInjectionPoint(73);
5 >> 5;
FuzzerInjectionPoint(74);
function f67(a68) {
FuzzerInjectionPoint(75);
    v63[v35] = 3n;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
Object.defineProperty(BigUint64Array, "g", { configurable: true, set: f67 });
FuzzerInjectionPoint(78);
BigUint64Array.g = 8;
FuzzerInjectionPoint(79);
const v69 = new BigUint64Array(5);
FuzzerInjectionPoint(80);
function f70(a71, a72) {
FuzzerInjectionPoint(81);
    function f73() {
FuzzerInjectionPoint(82);
    }
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
const v76 = new Uint8ClampedArray(67);
FuzzerInjectionPoint(85);
let v77;
FuzzerInjectionPoint(86);
try { v77 = v76.find(v69); } catch (e) {}
FuzzerInjectionPoint(87);
const v78 = [v69,Uint8ClampedArray,8];
FuzzerInjectionPoint(88);
const v79 = [Int16Array,BigUint64Array,BigUint64Array];
FuzzerInjectionPoint(89);
class C80 {

    [v77];

    static #o(a82, a83) {
FuzzerInjectionPoint(92);
    }

    get a() {
FuzzerInjectionPoint(94);
        return v59;
FuzzerInjectionPoint(95);
    }

}
FuzzerInjectionPoint(97);
function f85(a86, a87) {
FuzzerInjectionPoint(98);
    const v91 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07,

        0x01, 0x60, 0x02, 0x7C, 0x7F, 0x01, 0x7D, 0x03, 0x02, 0x01,

        0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00,

        0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01,

        0x00, 0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

    ])));
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
const v92 = C80?.constructor;
FuzzerInjectionPoint(107);
try { new v92(8); } catch (e) {}
FuzzerInjectionPoint(108);
const v94 = new C80();
FuzzerInjectionPoint(109);
const v95 = v94?.constructor;
FuzzerInjectionPoint(110);
try { new v95(); } catch (e) {}
FuzzerInjectionPoint(111);
const v97 = new C80();
FuzzerInjectionPoint(112);
function f98(a99) {
FuzzerInjectionPoint(113);
}
FuzzerInjectionPoint(114);
const v100 = v97?.constructor;
FuzzerInjectionPoint(115);
try { new v100(); } catch (e) {}
FuzzerInjectionPoint(116);
class C102 {

    o(a104) {
FuzzerInjectionPoint(118);
    }

}
FuzzerInjectionPoint(120);
function f105(a106, a107) {
FuzzerInjectionPoint(121);
    const v108 = {};
FuzzerInjectionPoint(122);
}
FuzzerInjectionPoint(123);
try { new Uint16Array(v78, v79, Int16Array); } catch (e) {}
FuzzerInjectionPoint(124);
let v111 = 3.0;
FuzzerInjectionPoint(125);
v111--;
FuzzerInjectionPoint(126);
function f113(a114, a115, a116) {
FuzzerInjectionPoint(127);
    let v117 = v111 / v111;
FuzzerInjectionPoint(128);
    v117--;
FuzzerInjectionPoint(129);
}
FuzzerInjectionPoint(130);
const v119 = f113();
FuzzerInjectionPoint(131);
const v120 = f113(v119, v119, v111);
FuzzerInjectionPoint(132);
%OptimizeFunctionOnNextCall(f113);
FuzzerInjectionPoint(133);
f113(f113, v120, v111);