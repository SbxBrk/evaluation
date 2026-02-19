
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C10 {

}
FuzzerInjectionPoint(13);
function f11() {
FuzzerInjectionPoint(14);
    const v12 = [536870912,4];
FuzzerInjectionPoint(15);
    const v14 = {};
FuzzerInjectionPoint(16);
    for (let [i18, i19] = (() => {
FuzzerInjectionPoint(17);
            try { C10.n(v14); } catch (e) {}
FuzzerInjectionPoint(18);
            return [0, 10];
FuzzerInjectionPoint(19);
        })();

        i18;

        ) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    function f27(a28, a29, a30) {
FuzzerInjectionPoint(24);
        return Math.log10();
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    let v32 = f27();
FuzzerInjectionPoint(27);
    for (const v33 of v12) {
FuzzerInjectionPoint(28);
        v32 &= v33;
FuzzerInjectionPoint(29);
        const v44 = {

            apply: f1,

            call: f27,

            [WeakSet]: Array,

            maxByteLength: 4294967296,

            e: WeakSet,

            __proto__: v12,

            type: "boolean",

            construct: Symbol,

            defineProperty: f6,

            m(a35, a36, a37) {
FuzzerInjectionPoint(40);
                return f3;
FuzzerInjectionPoint(41);
            },

            get f() {
FuzzerInjectionPoint(43);
                return this;
FuzzerInjectionPoint(44);
            },

            deleteProperty: Symbol,

            get: f6,

            getPrototypeOf: f6,

            set f(a40) {
FuzzerInjectionPoint(49);
            },

            ...C10,

            maxByteLength: 10000,

            set f(a42) {
FuzzerInjectionPoint(53);
            },

            has: f27,

            10000: f3,

            type: v4,

            get f() {
FuzzerInjectionPoint(58);
                return f3;
FuzzerInjectionPoint(59);
            },

            preventExtensions: f3,

            set: f11,

        };
FuzzerInjectionPoint(63);
        new Proxy(v14, v44);
FuzzerInjectionPoint(64);
    }
FuzzerInjectionPoint(65);
    return f11;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
const t66 = f11();
FuzzerInjectionPoint(68);
t66();
FuzzerInjectionPoint(69);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(70);
f11();