
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 {

}
FuzzerInjectionPoint(6);
const v7 = new C6();
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    a10.length;
FuzzerInjectionPoint(9);
    return {};
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8(0.9987684019330763, F0);
FuzzerInjectionPoint(12);
const v14 = f8(0.9987684019330763, v7);
FuzzerInjectionPoint(13);
f8(C6, C6);
FuzzerInjectionPoint(14);
class C16 {

    constructor(a18, a19) {
FuzzerInjectionPoint(16);
        const t15 = this.e;
FuzzerInjectionPoint(17);
        t15(v7, this);
FuzzerInjectionPoint(18);
        f8(this, v14);
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(20);
        f8(this, v14);
FuzzerInjectionPoint(21);
    }

    e = f8;

}
FuzzerInjectionPoint(24);
new C16();