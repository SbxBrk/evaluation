
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    a6.toLocaleString;
FuzzerInjectionPoint(7);
    return { __proto__: v1 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f4(C2, v3);
FuzzerInjectionPoint(10);
f4(C2, C2);
FuzzerInjectionPoint(11);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(13);
        const t12 = this.e;
FuzzerInjectionPoint(14);
        t12(this, this);
FuzzerInjectionPoint(15);
        f4(this, v9);
FuzzerInjectionPoint(16);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
    }

    e = f4;

}
FuzzerInjectionPoint(20);
new C11(C11, v9);
FuzzerInjectionPoint(21);
new C11();