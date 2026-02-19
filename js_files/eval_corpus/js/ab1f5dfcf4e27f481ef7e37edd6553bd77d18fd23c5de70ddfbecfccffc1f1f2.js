
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();
FuzzerInjectionPoint(2);
class C9 {

}
FuzzerInjectionPoint(4);
const v10 = new C9();
FuzzerInjectionPoint(5);
v10.g = v10;
FuzzerInjectionPoint(6);
function f11(a12, a13) {
FuzzerInjectionPoint(7);
    try { a13.propertyIsEnumerable(-999583.6677010162); } catch (e) {}
FuzzerInjectionPoint(8);
    a12[16] = a12;
FuzzerInjectionPoint(9);
    a13[16];
FuzzerInjectionPoint(10);
    a13[16] = a13;
FuzzerInjectionPoint(11);
    const v16 = {};
FuzzerInjectionPoint(12);
    const v17 = [v16];
FuzzerInjectionPoint(13);
    try { v17.splice(-15, a12); } catch (e) {}
FuzzerInjectionPoint(14);
    let v19 = -1922237579;
FuzzerInjectionPoint(15);
    v19++;
FuzzerInjectionPoint(16);
    const v22 = 624027491 + 624027491;
FuzzerInjectionPoint(17);
    v22 + v22;
FuzzerInjectionPoint(18);
    v16.h = v16;
FuzzerInjectionPoint(19);
    return v16;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v24 = f11(v10, C9);
FuzzerInjectionPoint(22);
class C25 {

    constructor(a27, a28) {
FuzzerInjectionPoint(24);
        this.e(a27, this);
FuzzerInjectionPoint(25);
        f11(this, v24);
FuzzerInjectionPoint(26);
        %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(27);
    }

    e = f11;

}
FuzzerInjectionPoint(30);
new C25(C9);
FuzzerInjectionPoint(31);
new C25(v24);