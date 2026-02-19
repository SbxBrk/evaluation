
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
function F3() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.a = F3;
FuzzerInjectionPoint(5);
    v1[0] = 934;
FuzzerInjectionPoint(6);
    const t5 = 934;
FuzzerInjectionPoint(7);
    t5[Symbol] = this;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f6(a7, a8) {
FuzzerInjectionPoint(10);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(11);
        new F3();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6(f6(), F3);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(F3, Int8Array);
FuzzerInjectionPoint(18);