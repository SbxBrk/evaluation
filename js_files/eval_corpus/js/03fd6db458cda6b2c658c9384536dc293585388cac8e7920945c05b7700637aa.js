
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return Math.pow(Uint8Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(f1, f1);
FuzzerInjectionPoint(5);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(7);
        const t6 = this.e;
FuzzerInjectionPoint(8);
        t6();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    }

    e = f1;

}
FuzzerInjectionPoint(13);
class C13 extends C7 {

}
FuzzerInjectionPoint(15);
new C13();
FuzzerInjectionPoint(16);
new C13();