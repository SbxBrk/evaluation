
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static #valueOf(a4, a5, a6) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v7 = [C2,C2,C2,C2,C2];
FuzzerInjectionPoint(6);
([C2,-836507.0276582995]).toSorted();
FuzzerInjectionPoint(7);
Object.defineProperty(v7, 2269423693, { configurable: true, value: -1000.0 });
FuzzerInjectionPoint(8);
class C10 {

}
FuzzerInjectionPoint(10);
const v11 = new C10();
FuzzerInjectionPoint(11);
const v12 = new C10();
FuzzerInjectionPoint(12);
function f13(a14, a15) {
FuzzerInjectionPoint(13);
    a14[16];
FuzzerInjectionPoint(14);
    a15[16] = a15;
FuzzerInjectionPoint(15);
    a14[16] = a14;
FuzzerInjectionPoint(16);
    a15[16] = a15;
FuzzerInjectionPoint(17);
    return {};
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v18 = f13(v11, v12);
FuzzerInjectionPoint(20);
const v19 = f13(v12, C10);
FuzzerInjectionPoint(21);
class C20 {

    constructor(a22, a23) {
FuzzerInjectionPoint(23);
        const t22 = this.e;
FuzzerInjectionPoint(24);
        t22(a23, this);
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(26);
        f13(this, v18);
FuzzerInjectionPoint(27);
    }

    e = f13;

}
FuzzerInjectionPoint(30);
new C20(v12, v19);
FuzzerInjectionPoint(31);
new C20(v18, v18);