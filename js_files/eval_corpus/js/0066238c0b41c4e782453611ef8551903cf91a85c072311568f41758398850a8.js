
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-256n << -256n;

Uint8Array.h = Uint8Array;
FuzzerInjectionPoint(3);
new Uint8Array(9);
FuzzerInjectionPoint(4);
new Uint8Array(2135);

new Float64Array(1);
FuzzerInjectionPoint(6);
const t5 = ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(7);
new t5();
FuzzerInjectionPoint(8);
class C20 {

    2227607860 = -4294967297;

}

const v21 = /abc?/musg;
FuzzerInjectionPoint(12);
const v22 = /W/dsgi;
FuzzerInjectionPoint(13);
const v23 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(14);
v23.b = v23;
FuzzerInjectionPoint(15);
v23.slice = v23;
FuzzerInjectionPoint(16);
function f24(a25, a26) {
FuzzerInjectionPoint(17);
    a25.flags;
FuzzerInjectionPoint(18);
    a25.flags;
FuzzerInjectionPoint(19);
    a25.dotAll = a25;
FuzzerInjectionPoint(20);
    const v32 = {

        105: a25,

        ...v22,

        __proto__: v22,

        p(a30) {
FuzzerInjectionPoint(25);
            super.d ||= a30;

            return a25;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    v32[105];
FuzzerInjectionPoint(30);
    v32[105] = v32;
FuzzerInjectionPoint(31);
    function F34(a36, a37, a38) {
FuzzerInjectionPoint(32);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
        a38 ?? a38;
FuzzerInjectionPoint(34);
        const v40 = a37.dotAll;
FuzzerInjectionPoint(35);
        v40 && v40;
FuzzerInjectionPoint(36);
        this.f = a36;

    }
FuzzerInjectionPoint(38);
    new F34(v22, v22);
FuzzerInjectionPoint(39);
    const v43 = new F34(v21, a26, v21);
FuzzerInjectionPoint(40);
    v43.c = v43;
FuzzerInjectionPoint(41);
    const v44 = v43.f;

    v44.b = v44;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v46 = new Uint16Array();
FuzzerInjectionPoint(45);
v46.buffer.transfer();
FuzzerInjectionPoint(46);
class C49 {

}
FuzzerInjectionPoint(48);
try { f24.toString(); } catch (e) {}
FuzzerInjectionPoint(49);
Object.defineProperty(f24, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(50);
const v51 = f24(v22, v22);
FuzzerInjectionPoint(51);
v51 ?? v51;
FuzzerInjectionPoint(52);
const v53 = v21.__proto__;
FuzzerInjectionPoint(53);
v53.c = f24;
FuzzerInjectionPoint(54);
v53.c = v53;
FuzzerInjectionPoint(55);
f24(v53, f24);
FuzzerInjectionPoint(56);
const v55 = f24(v53, f24);
FuzzerInjectionPoint(57);
try { v55.p(); } catch (e) {}
FuzzerInjectionPoint(58);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(59);
const v57 = f24(v23, v21);
FuzzerInjectionPoint(60);
v57 ?? v57;
FuzzerInjectionPoint(61);
let v59 = "string";
FuzzerInjectionPoint(62);
v59--;
FuzzerInjectionPoint(63);
try { v23.slice(); } catch (e) {}
FuzzerInjectionPoint(64);
1 !== 1;
FuzzerInjectionPoint(65);
class C64 {

    constructor(a66, a67) {
FuzzerInjectionPoint(67);
        try {
FuzzerInjectionPoint(68);
            super.p();
FuzzerInjectionPoint(69);
        } catch(e69) {
FuzzerInjectionPoint(70);
            const t69 = e69.constructor;
FuzzerInjectionPoint(71);
            t69();
FuzzerInjectionPoint(72);
        }

    }

}