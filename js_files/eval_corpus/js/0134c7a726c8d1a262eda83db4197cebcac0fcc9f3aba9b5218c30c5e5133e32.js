
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Symbol.toPrimitive;
FuzzerInjectionPoint(4);
const v6 = [C1,4.337963769268121,C1];
FuzzerInjectionPoint(5);
const v7 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(6);
class C10 {

}
FuzzerInjectionPoint(8);
const v13 = [];
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
    const v19 = {

        [v13]: 3.0,

        ...v6,

        g: -1.7647540576263591e+308,

        [Uint16Array]: "symbol",

        115: v7,

        h: 9007199254740991,

        ...C10,

        __proto__: v13,

        valueOf() {
FuzzerInjectionPoint(20);
            try { this.getOwnPropertySymbols(9007199254740991, this, v7); } catch (e) {}
FuzzerInjectionPoint(21);
            ("dNd").small();
FuzzerInjectionPoint(22);
            const t1 = "dNd";
FuzzerInjectionPoint(23);
            t1[3] ||= v13;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v19.valueOf(v19, v7, 64, v19);
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f14 ?? f14;
FuzzerInjectionPoint(29);
for (let v22 = 0; v22 < 100; v22++) {
FuzzerInjectionPoint(30);
    f14();
FuzzerInjectionPoint(31);
}