
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static set e(a5) {
FuzzerInjectionPoint(3);
        let v4 = this;
FuzzerInjectionPoint(4);
        const v8 = -4.0 * -4;
FuzzerInjectionPoint(5);
        ++v4;
FuzzerInjectionPoint(6);
        Math.sqrt(-4);
FuzzerInjectionPoint(7);
        !v8;
FuzzerInjectionPoint(8);
    }

    static 128;

    #e = "8";

}
FuzzerInjectionPoint(12);
const v12 = new C3();
FuzzerInjectionPoint(13);
const v13 = v12?.constructor;
FuzzerInjectionPoint(14);
try {
FuzzerInjectionPoint(15);
const t0 = 4294967296;
FuzzerInjectionPoint(16);
new t0();
FuzzerInjectionPoint(17);
} catch (e) {}
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
const v16 = new C3();
FuzzerInjectionPoint(20);
new Set();
FuzzerInjectionPoint(21);
127 >> 127;
FuzzerInjectionPoint(22);
const v29 = {

    p(a22, a23) {
FuzzerInjectionPoint(24);
        a23 ?? a23;
FuzzerInjectionPoint(25);
        let v25 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(26);
        const v26 = v25?.constructor;
FuzzerInjectionPoint(27);
        try { v26(v12, 4294967296); } catch (e) {}
FuzzerInjectionPoint(28);
        const v28 = { e: v16 };
FuzzerInjectionPoint(29);
        return C3;
FuzzerInjectionPoint(30);
    },

};
FuzzerInjectionPoint(32);
class C30 extends v13 {

}