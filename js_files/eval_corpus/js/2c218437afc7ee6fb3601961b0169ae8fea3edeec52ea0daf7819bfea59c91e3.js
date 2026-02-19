
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5[16] = a5;
FuzzerInjectionPoint(5);
    a6[16] = a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(C3, C3);
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f9(a10) {
FuzzerInjectionPoint(11);
    const v12 = [1,10,-9223372036854775808,512,3];
FuzzerInjectionPoint(12);
    function f13(a14, a15) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    v12.constructor = f13;
FuzzerInjectionPoint(15);
    v12.splice(-4096);
FuzzerInjectionPoint(16);
    gc();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
Object.defineProperty(C3, 16, { configurable: true, get: f8, set: f9 });
FuzzerInjectionPoint(19);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(21);
        const t20 = this.e;
FuzzerInjectionPoint(22);
        t20(C3, this);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(24);
    }

    e = f4;

}
FuzzerInjectionPoint(27);
new C19();
FuzzerInjectionPoint(28);
new C19();