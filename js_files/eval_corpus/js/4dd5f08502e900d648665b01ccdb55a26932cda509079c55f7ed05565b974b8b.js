
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
v1.g = v1;
FuzzerInjectionPoint(5);
const v2 = new C0();
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    a4.g = a4;
FuzzerInjectionPoint(8);
    let v6;
FuzzerInjectionPoint(9);
    try { v6 = a5.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(10);
    try { v6.isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(11);
    a4[16] = a4;
FuzzerInjectionPoint(12);
    a5[16];
FuzzerInjectionPoint(13);
    a5[16] = a5;
FuzzerInjectionPoint(14);
    const v9 = {};
FuzzerInjectionPoint(15);
    v9.h = v9;
FuzzerInjectionPoint(16);
    return v9;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v10 = f3(v1, v2);
FuzzerInjectionPoint(19);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(21);
        this.e(a13, this);
FuzzerInjectionPoint(22);
        f3(this, v10);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(24);
    }

    e = f3;

}
FuzzerInjectionPoint(27);
new C11(f3);
FuzzerInjectionPoint(28);
new C11(v2);
FuzzerInjectionPoint(29);
new C11(v10);