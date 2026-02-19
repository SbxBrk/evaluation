
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = new C1("symbol", C1);
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
[v2,4.337963769268121,v3];
FuzzerInjectionPoint(7);
[10000];
FuzzerInjectionPoint(8);
const v9 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(9);
class C14 {

    static [1.5554632819502635e+308] = 1.5554632819502635e+308;

}
FuzzerInjectionPoint(12);
[-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(13);
C14.d = C14;
FuzzerInjectionPoint(14);
const v21 = [];
FuzzerInjectionPoint(15);
for (let v22 = 0; v22 < 100; v22++) {
FuzzerInjectionPoint(16);
    let v24 = undefined;
FuzzerInjectionPoint(17);
    const v29 = {

        a: BigInt64Array,

        [v21]: 3.0,

        h: 9007199254740991,

        ...C14,

        __proto__: v21,

        valueOf() {
FuzzerInjectionPoint(24);
            try { this.reverse(9007199254740991, this, v9); } catch (e) {}
FuzzerInjectionPoint(25);
            try { ("dNd").small(); } catch (e) {}
FuzzerInjectionPoint(26);
            const t2 = "dNd";
FuzzerInjectionPoint(27);
            t2[153] |= v21;
FuzzerInjectionPoint(28);
            v24 = this;
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    try { v29.reduce(64); } catch (e) {}
FuzzerInjectionPoint(32);
    const v31 = v29.valueOf(v29, v9, 64, v29, v29);
FuzzerInjectionPoint(33);
    try { v31.entries(); } catch (e) {}
FuzzerInjectionPoint(34);
    const v33 = v24 ?? v24;
FuzzerInjectionPoint(35);
    v33 ?? v33;
FuzzerInjectionPoint(36);
}