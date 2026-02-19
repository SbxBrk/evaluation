
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    a3[16] = a3;
FuzzerInjectionPoint(6);
    a4[16] = a3;
FuzzerInjectionPoint(7);
    const v5 = a4[16];
FuzzerInjectionPoint(8);
    a4[16] = a4;
FuzzerInjectionPoint(9);
    a3[16] = a3;
FuzzerInjectionPoint(10);
    const v8 = {

        set e(a7) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v8.h = v5;
FuzzerInjectionPoint(15);
    return v8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v9 = f2(C0, v1);
FuzzerInjectionPoint(18);
f2(C0, C0);
FuzzerInjectionPoint(19);
function f11() {
FuzzerInjectionPoint(20);
    return v9;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function f12(a13) {
FuzzerInjectionPoint(23);
    return f2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
Object.defineProperty(v1, 16, { configurable: true, get: f11, set: f12 });
FuzzerInjectionPoint(26);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(28);
        const t27 = this.e;
FuzzerInjectionPoint(29);
        t27(v1, this);
FuzzerInjectionPoint(30);
        f2(this, v9);
FuzzerInjectionPoint(31);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(32);
    }

    e = f2;

}
FuzzerInjectionPoint(35);
new C14();
FuzzerInjectionPoint(36);
new C14();