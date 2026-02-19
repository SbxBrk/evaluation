
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [810.8314073315573,2.220446049250313e-16,-6.0175618674508335,-1000.0,-2.2250738585072014e-308,5.0];
FuzzerInjectionPoint(2);
const v1 = [v0,v0,v0];
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    a5[16] = a5;
FuzzerInjectionPoint(7);
    return f4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(C3);
FuzzerInjectionPoint(10);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(12);
        this.e(v0);
FuzzerInjectionPoint(13);
        this.e(a11);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
        f4(this);
FuzzerInjectionPoint(16);
    }

    e = f4;

}
FuzzerInjectionPoint(19);
new C8(Uint8ClampedArray, v1);