
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = -4294967295 !== -4294967295;
FuzzerInjectionPoint(2);
new Int32Array(10);
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
const t0 = 4;
FuzzerInjectionPoint(5);
t0();
FuzzerInjectionPoint(6);
} catch (e) {}
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
const t0 = "e";
FuzzerInjectionPoint(9);
t0(1073741824);
FuzzerInjectionPoint(10);
} catch (e) {}
FuzzerInjectionPoint(11);
class C12 {

}
FuzzerInjectionPoint(13);
gc({ type: "minor" });
FuzzerInjectionPoint(14);
class C17 extends C12 {

    static #valueOf(a19, a20) {
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
function f21(a22, a23) {
FuzzerInjectionPoint(19);
    const v24 = a23.constructor;
FuzzerInjectionPoint(20);
    try { v24(); } catch (e) {}
FuzzerInjectionPoint(21);
    let v26;
FuzzerInjectionPoint(22);
    try { v26 = new v24(); } catch (e) {}
FuzzerInjectionPoint(23);
    try { v26.propertyIsEnumerable(a23); } catch (e) {}
FuzzerInjectionPoint(24);
    const v41 = {

        ...a22,

        c: C17,

        e: C17,

        __proto__: C12,

        [a22]: C12,

        ...a23,

        [a22](a29, a30, a31, a32) {
FuzzerInjectionPoint(32);
            const v33 = (a34, a35, a36) => {
FuzzerInjectionPoint(33);
                a36--;
FuzzerInjectionPoint(34);
                return a29;
FuzzerInjectionPoint(35);
            };
FuzzerInjectionPoint(36);
            try { a29(); } catch (e) {}
FuzzerInjectionPoint(37);
            a32 = this;
FuzzerInjectionPoint(38);
            super[C17];
FuzzerInjectionPoint(39);
            /A(?:ab)|cde(ab|cde)(?=)/musi;
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
const t42 = f21.bind(1);
FuzzerInjectionPoint(44);
t42("e", v2);