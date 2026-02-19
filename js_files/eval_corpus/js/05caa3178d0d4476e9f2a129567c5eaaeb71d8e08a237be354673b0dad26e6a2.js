
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        ...4294967297,

        ...-39898,

        ...1024,

        d: -39898,

        0: 1024,

        g: 4294967297,

        [-39898]: 1024,

        b: -39898,

        h: 4294967297,

        4: -39898,

        c: 1024,

        __proto__: -39898,

    };
FuzzerInjectionPoint(16);
    return v4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v5 = f0();
FuzzerInjectionPoint(19);
const v6 = f0();
FuzzerInjectionPoint(20);
const v7 = f0();
FuzzerInjectionPoint(21);
function f8(a9) {
FuzzerInjectionPoint(22);
    const v22 = {

        ...v5,

        o(a11, a12) {
FuzzerInjectionPoint(25);
            let v10 = this;
FuzzerInjectionPoint(26);
            for (let v13 = 0; v13 < 32; v13++) {
FuzzerInjectionPoint(27);
                const v15 = "p" + v13;
FuzzerInjectionPoint(28);
                f8 = a12;
FuzzerInjectionPoint(29);
                a12[v15] = v13;
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            Math.cosh(2.45538884792661e+307);
FuzzerInjectionPoint(32);
            const v20 = --v10;
FuzzerInjectionPoint(33);
            v20 ** 268435441;
FuzzerInjectionPoint(34);
            return v20;
FuzzerInjectionPoint(35);
        },

    };
FuzzerInjectionPoint(37);
    return v22;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v23 = f8(v6);
FuzzerInjectionPoint(40);
f8(v7);
FuzzerInjectionPoint(41);
const v25 = f8(v6);
FuzzerInjectionPoint(42);
try { f8.fill(v25, Set, Set, v23); } catch (e) {}
FuzzerInjectionPoint(43);
let v30 = -2;
FuzzerInjectionPoint(44);
v30 << v30;
FuzzerInjectionPoint(45);
const v33 = 9007199254740990 % 9007199254740990;
FuzzerInjectionPoint(46);
Math.max(-1000.0);
FuzzerInjectionPoint(47);
Math.acosh(v33);
FuzzerInjectionPoint(48);
v30++;
FuzzerInjectionPoint(49);
new Set();
FuzzerInjectionPoint(50);
const v41 = new Uint32Array(3127);
FuzzerInjectionPoint(51);
function f43() {
FuzzerInjectionPoint(52);
    return v41;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
[BigInt64Array,f43,...BigInt64Array] = f43();