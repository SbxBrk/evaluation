
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
11405 % 11405;
FuzzerInjectionPoint(2);
[-10];
FuzzerInjectionPoint(3);
class C5 {

    constructor(a7, a8) {

    }

}
FuzzerInjectionPoint(7);
try { C5(); } catch (e) {}
FuzzerInjectionPoint(8);
const v10 = new C5("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(9);
v10.g = v10;
FuzzerInjectionPoint(10);
const v11 = new C5();
FuzzerInjectionPoint(11);
function f12(a13, a14) {
FuzzerInjectionPoint(12);
    a13[16] = a13;
FuzzerInjectionPoint(13);
    a14[16];
FuzzerInjectionPoint(14);
    a14[16] = a14;
FuzzerInjectionPoint(15);
    const v16 = {};
FuzzerInjectionPoint(16);
    v16.h = v16;
FuzzerInjectionPoint(17);
    return v16;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v17 = f12(v10, v11);
FuzzerInjectionPoint(20);
class C18 {

    constructor(a20, a21) {
FuzzerInjectionPoint(22);
        this.e(a20, this);
FuzzerInjectionPoint(23);
        f12(this, v17);
FuzzerInjectionPoint(24);
        %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(25);
    }

    e = f12;

}
FuzzerInjectionPoint(28);
new C18(v11);
FuzzerInjectionPoint(29);
new C18(v17, v17);
FuzzerInjectionPoint(30);
new C18(v10);
FuzzerInjectionPoint(31);
[-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];