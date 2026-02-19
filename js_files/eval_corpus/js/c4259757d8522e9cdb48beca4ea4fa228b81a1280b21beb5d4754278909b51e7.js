
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 {

    static g;

}
FuzzerInjectionPoint(6);
class C2 {

}
FuzzerInjectionPoint(8);
new C2(C1);
FuzzerInjectionPoint(9);
const v6 = new Uint8Array(2);
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    for (let v10 = 0; v10 < 32; v10++) {
FuzzerInjectionPoint(12);
        v6["p" + v10] = v10;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v24 = {

        o(a16, a17) {
FuzzerInjectionPoint(16);
        },

        __proto__: "resizable",

        10: "resizable",

        f: -268435456,

        ..."resizable",

        [f8](a19, a20) {
FuzzerInjectionPoint(22);
        },

        b: -268435456,

        a: 2,

        ...v6,

        ...C1,

        4: f8,

        [f8]: -268435456,

        set d(a22) {
FuzzerInjectionPoint(30);
            super.b;
FuzzerInjectionPoint(31);
        },

        e: -6,

        d: -6,

        b: "resizable",

        c: C1,

        h: Uint32Array,

        g: "resizable",

        b: "resizable",

    };
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
for (let v25 = 0; v25 < 100; v25++) {
FuzzerInjectionPoint(42);
    f8();
FuzzerInjectionPoint(43);
}