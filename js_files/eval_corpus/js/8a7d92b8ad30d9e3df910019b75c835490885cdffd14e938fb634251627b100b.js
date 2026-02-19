
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
[2.9797327311779895,1.6024521970920281e+308,0.33375841991994726,-483360.5498430997,2.0,1.019335515283635e+308,-3.2554745486685333];
FuzzerInjectionPoint(8);
[1000000000.0];
FuzzerInjectionPoint(9);
const v8 = [0.9920755876443044,-2.2250738585072014e-308,7.066908401973933,3.0,Infinity,0.6700081696784687,-2.0,3.088859699351934,1000000000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(10);
class C12 {

    #o(a14, a15) {
FuzzerInjectionPoint(12);
        super.d -= 13;
FuzzerInjectionPoint(13);
        a15 ? v8 : a15;
FuzzerInjectionPoint(14);
    }

    static [-128] = v8;

    [13];

    static #b = -2147483649;

    m(a18, a19, a20) {
FuzzerInjectionPoint(19);
        return v8;
FuzzerInjectionPoint(20);
    }

    static 9;

}
FuzzerInjectionPoint(23);
const v21 = new C12();
FuzzerInjectionPoint(24);
const v22 = new C12();
FuzzerInjectionPoint(25);
function f23() {
FuzzerInjectionPoint(26);
    const v27 = constructor(-256, v4, v4, constructor, F0).Intl.ListFormat;
FuzzerInjectionPoint(27);
    new v27(v27, v8, v27);
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v22.toString = f23;
FuzzerInjectionPoint(30);
const v31 = new Uint16Array(15);
FuzzerInjectionPoint(31);
const v34 = new Float32Array(1024);
FuzzerInjectionPoint(32);
v34.toString = f23;
FuzzerInjectionPoint(33);
let v36 = v34[v31[64]];
FuzzerInjectionPoint(34);
class C38 {

    c;

    #m(a40, a41) {
FuzzerInjectionPoint(37);
        super[-14] = a41;
FuzzerInjectionPoint(38);
    }

    static {
FuzzerInjectionPoint(40);
        const v46 = {

            execution: "sync",

            [v22]: -256,

            ...C12,

            b: 15,

            f: v34,

            h: v36,

            type: v21,

        };
FuzzerInjectionPoint(49);
        Object.defineProperty(v46, "flavor", { writable: true, configurable: true, value: "major" });
FuzzerInjectionPoint(50);
        v46.execution;
FuzzerInjectionPoint(51);
        gc(v46);
FuzzerInjectionPoint(52);
    }

}
FuzzerInjectionPoint(54);
v36 >>>= v34;
FuzzerInjectionPoint(55);
const v51 = { maxByteLength: 2459 };
FuzzerInjectionPoint(56);
function f52(a53, a54) {
FuzzerInjectionPoint(57);
    const v56 = {

        get h() {
FuzzerInjectionPoint(59);
            return Uint16Array;
FuzzerInjectionPoint(60);
        },

    };
FuzzerInjectionPoint(62);
    return v8;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
class C57 extends f52 {

    #d = -2147483649;

}
FuzzerInjectionPoint(67);
const v59 = new SharedArrayBuffer(2459, v51);
FuzzerInjectionPoint(68);
Object.defineProperty(v59, "constructor", { writable: true, configurable: true, enumerable: true, value: f23 });
FuzzerInjectionPoint(69);
new Uint8Array(v59);
FuzzerInjectionPoint(70);
6 - 6;
FuzzerInjectionPoint(71);
const v65 = new Int8Array(6);
FuzzerInjectionPoint(72);
-1.7976931348623157e+308 >>> -1.7976931348623157e+308;
FuzzerInjectionPoint(73);
[-5.0,0.37698796410260504,-1000000000.0,-1.7976931348623157e+308,712.7951646351485,-2.0,-4.432789521135443];
FuzzerInjectionPoint(74);
new Float32Array();
FuzzerInjectionPoint(75);
const v70 = [649569114,28135,1000,-128,-1];
FuzzerInjectionPoint(76);
try { v70(); } catch (e) {}
FuzzerInjectionPoint(77);
-1.7976931348623157e+308 - 13;
FuzzerInjectionPoint(78);
const v75 = -1.0 << -1.0;
FuzzerInjectionPoint(79);
try { v59.slice(v75, 6); } catch (e) {}
FuzzerInjectionPoint(80);
v65[0];
FuzzerInjectionPoint(81);
v65[1];
FuzzerInjectionPoint(82);
let [,,...v79] = v65;
FuzzerInjectionPoint(83);
Math.exp();
FuzzerInjectionPoint(84);
("maxByteLength").toUpperCase();
FuzzerInjectionPoint(85);
const v84 = [1815640915,-1024,-16,268435439,129,0,1763139665,-940820939,-128,5];
FuzzerInjectionPoint(86);
try {
FuzzerInjectionPoint(87);
    function f85(a86) {
FuzzerInjectionPoint(88);
        Uint16Array(-4294967295, 9007199254740992, v3);
FuzzerInjectionPoint(89);
        Uint32Array();
FuzzerInjectionPoint(90);
    }
FuzzerInjectionPoint(91);
    Math[Symbol.toPrimitive] = f85;
FuzzerInjectionPoint(92);
    Math.asin(Math);
FuzzerInjectionPoint(93);
} catch(e95) {
FuzzerInjectionPoint(94);
    let e = v84;
FuzzerInjectionPoint(95);
} finally {
FuzzerInjectionPoint(96);
    try {
FuzzerInjectionPoint(97);
    const t0 = 2459;
FuzzerInjectionPoint(98);
    t0();
FuzzerInjectionPoint(99);
    } catch (e) {}
FuzzerInjectionPoint(100);
}