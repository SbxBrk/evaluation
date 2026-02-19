
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        [734026.6329304129](a3) {
FuzzerInjectionPoint(4);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
            }
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
const v6 = f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
function f8() {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f9() {
FuzzerInjectionPoint(15);
    return v6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f9 !== -4294967295;
FuzzerInjectionPoint(18);
new Int32Array(10);
FuzzerInjectionPoint(19);
try {
FuzzerInjectionPoint(20);
const t0 = 4;
FuzzerInjectionPoint(21);
t0();
FuzzerInjectionPoint(22);
} catch (e) {}
FuzzerInjectionPoint(23);
try { f8(1073741824); } catch (e) {}
FuzzerInjectionPoint(24);
class C21 {

}
FuzzerInjectionPoint(26);
gc({ type: "minor" });
FuzzerInjectionPoint(27);
class C26 extends C21 {

    static #valueOf(a28, a29) {
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
function f30(a31, a32) {
FuzzerInjectionPoint(32);
    const v33 = (52859).constructor;
FuzzerInjectionPoint(33);
    try { v33(); } catch (e) {}
FuzzerInjectionPoint(34);
    let v35;
FuzzerInjectionPoint(35);
    try { v35 = v33(); } catch (e) {}
FuzzerInjectionPoint(36);
    try { v35.propertyIsEnumerable(a32); } catch (e) {}
FuzzerInjectionPoint(37);
    const v50 = {

        ...a31,

        c: C26,

        e: C26,

        __proto__: C21,

        [a31]: C21,

        ...a32,

        [a31](a38, a39, a40, a41) {
FuzzerInjectionPoint(45);
            const v42 = (a43, a44, a45) => {
FuzzerInjectionPoint(46);
                a45--;
FuzzerInjectionPoint(47);
                return a38;
FuzzerInjectionPoint(48);
            };
FuzzerInjectionPoint(49);
            try { a38(); } catch (e) {}
FuzzerInjectionPoint(50);
            a41 = this;
FuzzerInjectionPoint(51);
            super[C26];
FuzzerInjectionPoint(52);
            /A(?:ab)|cde(ab|cde)(?=)/musi;
FuzzerInjectionPoint(53);
        },

    };
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f30("e", v13);