
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v6 = {

        ...1.585576618329016e+308,

        set b(a5) {
FuzzerInjectionPoint(5);
        },

        2: 8.87481395761715,

        b: 1.585576618329016e+308,

    };
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f0();
FuzzerInjectionPoint(12);
const v8 = f0();
FuzzerInjectionPoint(13);
const v9 = f0();
FuzzerInjectionPoint(14);
const v10 = [f0];
FuzzerInjectionPoint(15);
const v11 = f0 * v8;
FuzzerInjectionPoint(16);
f0[65537] = v7;
FuzzerInjectionPoint(17);
const v13 = [v7,v9,v7,f0,v9];
FuzzerInjectionPoint(18);
BigInt(-1.0);
FuzzerInjectionPoint(19);
7 >> 7;
FuzzerInjectionPoint(20);
[];
FuzzerInjectionPoint(21);
[];
FuzzerInjectionPoint(22);
const v21 = [];
FuzzerInjectionPoint(23);
const v22 = [-1e-15,906.3820157808566,1000000.0,-19504.868524338817,-2.7967137025373567,-4.514949428413207];
FuzzerInjectionPoint(24);
let v23;
FuzzerInjectionPoint(25);
try { v23 = v22.keys(); } catch (e) {}
FuzzerInjectionPoint(26);
function f24(a25, a26, a27) {
FuzzerInjectionPoint(27);
    const v28 = a26 / a26;
FuzzerInjectionPoint(28);
    const v29 = {};
FuzzerInjectionPoint(29);
    function f30(a31) {
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    Object.defineProperty(v29, "d", { set: f30 });
FuzzerInjectionPoint(32);
    v29.d = v23;
FuzzerInjectionPoint(33);
    const v42 = {

        301626191: f24,

        [a27]: v28,

        f: v28,

        a: f0,

        [7](a36) {
FuzzerInjectionPoint(39);
        },

        ...v13,

        p(a38) {
FuzzerInjectionPoint(42);
            super.d ||= a38;
FuzzerInjectionPoint(43);
            return f0;
FuzzerInjectionPoint(44);
        },

        3: v10,

        ...v10,

        __proto__: a25,

        ...f0,

        ...v7,

        e: f0,

        valueOf(a40) {
FuzzerInjectionPoint(52);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 7 });
FuzzerInjectionPoint(53);
        },

        c: v11,

    };
FuzzerInjectionPoint(56);
    function f43(a44, a45) {
FuzzerInjectionPoint(57);
        'use strict';
FuzzerInjectionPoint(58);
        f30(v21);
FuzzerInjectionPoint(59);
        v9.c = a25;
FuzzerInjectionPoint(60);
        return a45;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    const v52 = new Uint32Array();
FuzzerInjectionPoint(63);
    const v55 = new BigInt64Array(2455);
FuzzerInjectionPoint(64);
    function f56(a57, a58, a59, a60) {
FuzzerInjectionPoint(65);
        const v64 = {

            get g() {
FuzzerInjectionPoint(67);
            },

            f: f24,

            __proto__: v55,

            set h(a63) {
FuzzerInjectionPoint(71);
            },

        };
FuzzerInjectionPoint(73);
        return v64;
FuzzerInjectionPoint(74);
    }
FuzzerInjectionPoint(75);
    f56(2455, 3127, BigInt64Array, f56(256, 256, v55, v52));
FuzzerInjectionPoint(76);
    f43(v13, v21);
FuzzerInjectionPoint(77);
    BigUint64Array === "boolean";
FuzzerInjectionPoint(78);
    try { v23(0); } catch (e) {}
FuzzerInjectionPoint(79);
    v42.b = v28;
FuzzerInjectionPoint(80);
    return a25;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
const v74 = f24();
FuzzerInjectionPoint(83);
const v75 = f24(v74, v74, v23);
FuzzerInjectionPoint(84);
%OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(85);
f24(v74, v75, v22);