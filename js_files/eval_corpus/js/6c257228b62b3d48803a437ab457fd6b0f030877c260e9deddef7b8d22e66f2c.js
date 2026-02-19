
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    ++Uint8Array;
FuzzerInjectionPoint(3);
    let v6 = Math.pow(Uint8Array);
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(Uint8Array, f1);
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        const t9 = this.e;
FuzzerInjectionPoint(11);
        t9();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    }

    e = f1;

}
FuzzerInjectionPoint(16);
class C15 extends C9 {

}
FuzzerInjectionPoint(18);
new C15();
FuzzerInjectionPoint(19);
new C15();