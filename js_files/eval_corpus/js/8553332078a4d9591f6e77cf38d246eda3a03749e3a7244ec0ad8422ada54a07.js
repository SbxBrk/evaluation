
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    ++Uint8Array;
FuzzerInjectionPoint(3);
    return Math.pow(Uint8Array) >> 255;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(f2, f2);
FuzzerInjectionPoint(6);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(8);
        const v14 = this.e;
FuzzerInjectionPoint(9);
        v14(f2, this, a12, v14, f2);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    }

    e = f2;

}
FuzzerInjectionPoint(14);
class C16 extends C10 {

}
FuzzerInjectionPoint(16);
new C16();
FuzzerInjectionPoint(17);
new C16();