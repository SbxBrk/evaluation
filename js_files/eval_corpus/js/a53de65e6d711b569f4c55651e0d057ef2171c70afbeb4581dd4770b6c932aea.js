
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    2.0 + 2.0;
FuzzerInjectionPoint(3);
    const v11 = {

        7: 2.0,

        m(a5, a6) {
FuzzerInjectionPoint(6);
            let v7 = WebAssembly.JSTag;
FuzzerInjectionPoint(7);
            return v7;
FuzzerInjectionPoint(8);
        },

        [4294967296](a9, a10) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
129 >> 129;
FuzzerInjectionPoint(18);
3 >>> 3;
FuzzerInjectionPoint(19);
56359 ^ 56359;
FuzzerInjectionPoint(20);
let v24 = 256;
FuzzerInjectionPoint(21);
++v24;
FuzzerInjectionPoint(22);
const v27 = new Int8Array(v24);
FuzzerInjectionPoint(23);
new Uint16Array(12, f0, 40146, 127);
FuzzerInjectionPoint(24);
function F32(a34, a35, a36, a37) {
FuzzerInjectionPoint(25);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v38 = new F32(12, 12, 12, 536870887);
FuzzerInjectionPoint(28);
const v39 = new F32(12, v27, 536870887, v24);
FuzzerInjectionPoint(29);
const v40 = new F32(12, 12, 536870887, 12);
FuzzerInjectionPoint(30);
const v42 = ("p")?.split;
FuzzerInjectionPoint(31);
try { v42("p", v38); } catch (e) {}
FuzzerInjectionPoint(32);
function f44() {
FuzzerInjectionPoint(33);
    const v52 = {

        p(a46, a47) {
FuzzerInjectionPoint(35);
            return this;
FuzzerInjectionPoint(36);
        },

        [v39](a49, a50, a51) {
FuzzerInjectionPoint(38);
        },

        d: v40,

    };
FuzzerInjectionPoint(41);
    const v54 = v52["p"]();
FuzzerInjectionPoint(42);
    const v55 = v52.constructor;
FuzzerInjectionPoint(43);
    try { v55.keys(); } catch (e) {}
FuzzerInjectionPoint(44);
    const v57 = v55.bind(v54);
FuzzerInjectionPoint(45);
    try { v57(); } catch (e) {}
FuzzerInjectionPoint(46);
    const v59 = new F32(f0, v52, v55, F32);
FuzzerInjectionPoint(47);
    try { v59.hasOwnProperty(); } catch (e) {}
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v61 = f44();
FuzzerInjectionPoint(50);
const v62 = f44();
FuzzerInjectionPoint(51);
try { v62(65535); } catch (e) {}
FuzzerInjectionPoint(52);
const v64 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(53);
v64.b = v64;
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(v61);