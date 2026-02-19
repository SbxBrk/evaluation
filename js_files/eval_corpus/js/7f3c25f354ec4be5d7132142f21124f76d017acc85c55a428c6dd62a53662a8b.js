
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

}
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    ++Uint8Array;
FuzzerInjectionPoint(7);
    const v9 = 10 ^ Uint8Array;
FuzzerInjectionPoint(8);
    v9 * v9;
FuzzerInjectionPoint(9);
    a5[16] = a5;
FuzzerInjectionPoint(10);
    const v12 = a6[16]?.constructor;
FuzzerInjectionPoint(11);
    try { v12(v12); } catch (e) {}
FuzzerInjectionPoint(12);
    a6[16] = a6;
FuzzerInjectionPoint(13);
    a5[16] = a5;
FuzzerInjectionPoint(14);
    return C1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(C3, C3);
FuzzerInjectionPoint(17);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(19);
        try { this.e(C1); } catch (e) {}
FuzzerInjectionPoint(20);
        const t19 = this.e;
FuzzerInjectionPoint(21);
        t19(f4, this);
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(23);
    }

    e = f4;

}
FuzzerInjectionPoint(26);
new C15();
FuzzerInjectionPoint(27);
new C15();