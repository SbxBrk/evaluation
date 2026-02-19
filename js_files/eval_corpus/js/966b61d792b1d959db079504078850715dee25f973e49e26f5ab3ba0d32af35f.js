
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    function f6(a7) {
FuzzerInjectionPoint(6);
        return a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    a5.toString = f6;
FuzzerInjectionPoint(9);
    a5.propertyIsEnumerable();
FuzzerInjectionPoint(10);
    a4[16] = a4;
FuzzerInjectionPoint(11);
    a5[16] = a5;
FuzzerInjectionPoint(12);
    const v9 = {};
FuzzerInjectionPoint(13);
    const v10 = [f6,f6,f6,f6,f6];
FuzzerInjectionPoint(14);
    let v11;
FuzzerInjectionPoint(15);
    try { v11 = v10.splice(-15, a4); } catch (e) {}
FuzzerInjectionPoint(16);
    try { v11.values(f3, v11, a5, C1, a5); } catch (e) {}
FuzzerInjectionPoint(17);
    v9.h = v9;
FuzzerInjectionPoint(18);
    return v9;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v13 = f3(v2, C1);
FuzzerInjectionPoint(21);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(23);
        try { this.e(); } catch (e) {}
FuzzerInjectionPoint(24);
        this.e(a16, this);
FuzzerInjectionPoint(25);
        f3(this, v13);
FuzzerInjectionPoint(26);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(27);
    }

    e = f3;

}
FuzzerInjectionPoint(30);
new C14(C1);
FuzzerInjectionPoint(31);
new C14(v13);