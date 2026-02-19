
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(136);
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
const v5 = new C4();
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    C4[f6];
FuzzerInjectionPoint(7);
    ++Uint8Array;
FuzzerInjectionPoint(8);
    let v12 = 587365468;
FuzzerInjectionPoint(9);
    let v13 = 10;
FuzzerInjectionPoint(10);
    Math.pow(Uint8Array);
FuzzerInjectionPoint(11);
    v13 % ++v12;
FuzzerInjectionPoint(12);
    const v17 = v13 ^ Uint8Array;
FuzzerInjectionPoint(13);
    const v18 = ++v13;
FuzzerInjectionPoint(14);
    a7[16] = a7;
FuzzerInjectionPoint(15);
    a8[16];
FuzzerInjectionPoint(16);
    a8[16] = a8;
FuzzerInjectionPoint(17);
    a7[16] = a7;
FuzzerInjectionPoint(18);
    const v22 = {

        set e(a21) {
FuzzerInjectionPoint(20);
        },

        __proto__: v3,

        e: v12,

        4: v18,

        h: v17,

        c: 136,

    };
FuzzerInjectionPoint(27);
    v22.h = v22;
FuzzerInjectionPoint(28);
    return v22;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v23 = f6(C4, v5);
FuzzerInjectionPoint(31);
f6(C4, C4);
FuzzerInjectionPoint(32);
const v25 = f6(C4, v5);
FuzzerInjectionPoint(33);
class C26 {

    constructor(a28, a29) {
FuzzerInjectionPoint(35);
        const t34 = this.e;
FuzzerInjectionPoint(36);
        t34(v25, this);
FuzzerInjectionPoint(37);
        f6(this, v23);
FuzzerInjectionPoint(38);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(39);
    }

    e = f6;

}
FuzzerInjectionPoint(42);
new C26();
FuzzerInjectionPoint(43);
new C26();