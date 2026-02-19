
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-256n << -256n;
FuzzerInjectionPoint(2);
Uint8Array.h = Uint8Array;
FuzzerInjectionPoint(3);
new Uint8Array(9);
FuzzerInjectionPoint(4);
new Uint8Array(2135);
FuzzerInjectionPoint(5);
new Float64Array(1);
FuzzerInjectionPoint(6);
const t5 = ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(7);
new t5();
FuzzerInjectionPoint(8);
class C21 {

    2227607860 = -4294967297;

}
FuzzerInjectionPoint(11);
const v22 = /abc?/musg;
FuzzerInjectionPoint(12);
const v23 = /W/dsgi;
FuzzerInjectionPoint(13);
const v24 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(14);
v24.b = v24;
FuzzerInjectionPoint(15);
v24.slice = v24;
FuzzerInjectionPoint(16);
function f25(a26, a27) {
FuzzerInjectionPoint(17);
    a26.flags;
FuzzerInjectionPoint(18);
    a26.flags;
FuzzerInjectionPoint(19);
    a26.dotAll = a26;
FuzzerInjectionPoint(20);
    const v33 = {

        105: a26,

        ...v23,

        __proto__: v23,

        p(a31) {
FuzzerInjectionPoint(25);
            super.d ||= a31;
FuzzerInjectionPoint(26);
            return a26;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    v33[105];
FuzzerInjectionPoint(30);
    v33[105] = v33;
FuzzerInjectionPoint(31);
    function F35(a37, a38, a39) {
FuzzerInjectionPoint(32);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
        a39 ?? a39;
FuzzerInjectionPoint(34);
        const v41 = a38.dotAll;
FuzzerInjectionPoint(35);
        v41 && v41;
FuzzerInjectionPoint(36);
        this.f = a37;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    new F35(v23, v23);
FuzzerInjectionPoint(39);
    const v44 = new F35(v22, a27, v22);
FuzzerInjectionPoint(40);
    v44.c = v44;
FuzzerInjectionPoint(41);
    const v45 = v44.f;
FuzzerInjectionPoint(42);
    v45.b = v45;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v47 = new Uint16Array();
FuzzerInjectionPoint(45);
v47.buffer.transfer();
FuzzerInjectionPoint(46);
class C50 {

}
FuzzerInjectionPoint(48);
try { f25.toString(); } catch (e) {}
FuzzerInjectionPoint(49);
const v52 = v22.__proto__;
FuzzerInjectionPoint(50);
v52.c = v52;
FuzzerInjectionPoint(51);
let v53 = "string";
FuzzerInjectionPoint(52);
v53--;
FuzzerInjectionPoint(53);
try { v24.slice(); } catch (e) {}
FuzzerInjectionPoint(54);
1 !== 1;
FuzzerInjectionPoint(55);
class C58 {

    constructor(a60, a61) {
FuzzerInjectionPoint(57);
        try {
FuzzerInjectionPoint(58);
            super.p();
FuzzerInjectionPoint(59);
        } catch(e63) {
FuzzerInjectionPoint(60);
            const t59 = e63.constructor;
FuzzerInjectionPoint(61);
            t59();
FuzzerInjectionPoint(62);
        }
FuzzerInjectionPoint(63);
    }

}
FuzzerInjectionPoint(65);
new Uint32Array(802206740, 802206740);
FuzzerInjectionPoint(66);
new Uint8ClampedArray(3030);
FuzzerInjectionPoint(67);
new BigInt64Array(3030);
FuzzerInjectionPoint(68);
[22650,-11,4294967295,-9007199254740992,-428940127,73473008,-26891,-1074553982];
FuzzerInjectionPoint(69);
[268435456];
FuzzerInjectionPoint(70);
[952878890,9007199254740990,-13,-5,7,20376];
FuzzerInjectionPoint(71);
class C80 {

    m(a82) {
FuzzerInjectionPoint(73);
        function f83(a84, a85) {
FuzzerInjectionPoint(74);
            return a82;
FuzzerInjectionPoint(75);
        }
FuzzerInjectionPoint(76);
        const v87 = {};
FuzzerInjectionPoint(77);
        function f88() {
FuzzerInjectionPoint(78);
            return f88;
FuzzerInjectionPoint(79);
        }
FuzzerInjectionPoint(80);
        function f89(a90) {
FuzzerInjectionPoint(81);
            f88 ?? -0.0;
FuzzerInjectionPoint(82);
        }
FuzzerInjectionPoint(83);
        Object.defineProperty(v87, "type", { writable: true, configurable: true, enumerable: true, get: f88, set: f89 });
FuzzerInjectionPoint(84);
        Worker(f83, v87, Uint8ClampedArray, 721803.8146464545, 1000000.0);
FuzzerInjectionPoint(85);
    }

}
FuzzerInjectionPoint(87);
new C80();
FuzzerInjectionPoint(88);
try { Uint32Array.m(); } catch (e) {}