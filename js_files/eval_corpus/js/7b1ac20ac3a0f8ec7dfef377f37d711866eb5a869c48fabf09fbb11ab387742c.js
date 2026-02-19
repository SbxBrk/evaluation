
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
class C2 extends C0 {

}
FuzzerInjectionPoint(6);
class C3 {

}
FuzzerInjectionPoint(8);
const v4 = new C3();
FuzzerInjectionPoint(9);
function f5(a6, a7) {
FuzzerInjectionPoint(10);
    a6[16] = a6;
FuzzerInjectionPoint(11);
    a7[16];
FuzzerInjectionPoint(12);
    a7[16] = a7;
FuzzerInjectionPoint(13);
    const v9 = {};
FuzzerInjectionPoint(14);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(15);
        try { new C2(v10, a6, a7, ...v1); } catch (e) {}
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return v9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v12 = f5(C3, v1);
FuzzerInjectionPoint(20);
f5(v4, C3);
FuzzerInjectionPoint(21);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(24);
        f5(this, v12);
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
new C14();