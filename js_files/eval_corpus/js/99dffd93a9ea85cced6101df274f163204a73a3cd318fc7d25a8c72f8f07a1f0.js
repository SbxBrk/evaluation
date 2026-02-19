
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    let v5 = ++Uint8Array;
FuzzerInjectionPoint(5);
    v5++;
FuzzerInjectionPoint(6);
    const v8 = 10 ^ Uint8Array;
FuzzerInjectionPoint(7);
    const v9 = v8 * v8;
FuzzerInjectionPoint(8);
    v9 * v9;
FuzzerInjectionPoint(9);
    a3[16] = a3;
FuzzerInjectionPoint(10);
    a4[16];
FuzzerInjectionPoint(11);
    a4[16] = a4;
FuzzerInjectionPoint(12);
    a3[16] = a3;
FuzzerInjectionPoint(13);
    return a3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(C1, C1);
FuzzerInjectionPoint(16);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(18);
        try { this.e(); } catch (e) {}
FuzzerInjectionPoint(19);
        const t18 = this.e;
FuzzerInjectionPoint(20);
        t18(f2, this);
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(22);
    }

    e = f2;

}
FuzzerInjectionPoint(25);
new C13();
FuzzerInjectionPoint(26);
new C13();