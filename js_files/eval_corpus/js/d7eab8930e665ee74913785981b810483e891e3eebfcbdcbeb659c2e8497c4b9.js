
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a4[16] = f2;
FuzzerInjectionPoint(5);
    ++Uint8Array;
FuzzerInjectionPoint(6);
    return Math.pow(Uint8Array);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = f2(C1, C1);
FuzzerInjectionPoint(9);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(11);
        const t10 = this.e;
FuzzerInjectionPoint(12);
        t10(v8, this);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
class C15 extends C9 {

}
FuzzerInjectionPoint(19);
new C15();
FuzzerInjectionPoint(20);
new C15();