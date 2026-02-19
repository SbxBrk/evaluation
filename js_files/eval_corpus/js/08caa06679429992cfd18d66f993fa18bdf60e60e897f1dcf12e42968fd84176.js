
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = this.constructor;
FuzzerInjectionPoint(4);
        try { new v4(); } catch (e) {}
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C0();
FuzzerInjectionPoint(8);
function f7(a8, a9) {
FuzzerInjectionPoint(9);
    a9.b = a9;
FuzzerInjectionPoint(10);
    a8[16] = a8;
FuzzerInjectionPoint(11);
    const v10 = a9[16];
FuzzerInjectionPoint(12);
    v10 ?? v10;
FuzzerInjectionPoint(13);
    a9[16] = a9;
FuzzerInjectionPoint(14);
    const v12 = {};
FuzzerInjectionPoint(15);
    v12.g = v12;
FuzzerInjectionPoint(16);
    v12.h = v12;
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v13 = f7(C0, v6);
FuzzerInjectionPoint(20);
v13.b = v13;
FuzzerInjectionPoint(21);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(23);
        this.e(a16, this);
FuzzerInjectionPoint(24);
        f7(this, v13);
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(26);
    }

    e = f7;

}
FuzzerInjectionPoint(29);
new C14(v6);
FuzzerInjectionPoint(30);
new C14(v13);
FuzzerInjectionPoint(31);
new C14(C0);