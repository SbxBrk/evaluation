
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
v2.g = v2;
FuzzerInjectionPoint(5);
const v3 = new C1();
FuzzerInjectionPoint(6);
const v4 = new C1();
FuzzerInjectionPoint(7);
function f5(a6, a7) {
FuzzerInjectionPoint(8);
    try { a7.isPrototypeOf(a7); } catch (e) {}
FuzzerInjectionPoint(9);
    a6[16] = a6;
FuzzerInjectionPoint(10);
    a7[16];
FuzzerInjectionPoint(11);
    a7[16] = a7;
FuzzerInjectionPoint(12);
    a6[16] = a6;
FuzzerInjectionPoint(13);
    const v12 = {

        set e(a11) {
FuzzerInjectionPoint(15);
        },

        [a6]: v3,

    };
FuzzerInjectionPoint(18);
    v12.h = v12;
FuzzerInjectionPoint(19);
    return v12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v13 = f5(v2, v4);
FuzzerInjectionPoint(22);
f5(v3, C1);
FuzzerInjectionPoint(23);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(25);
        this.e(a17, this);
FuzzerInjectionPoint(26);
        f5(this, v13);
FuzzerInjectionPoint(27);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(28);
        f5(this, v13);
FuzzerInjectionPoint(29);
    }

    e = f5;

}
FuzzerInjectionPoint(32);
new C15(v4);
FuzzerInjectionPoint(33);
new C15(v4);