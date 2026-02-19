
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    Math.imul(0.6669023696400264, f0);
FuzzerInjectionPoint(6);
    return Math;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f2(f0, 0.6669023696400264);
FuzzerInjectionPoint(9);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(11);
        const t10 = this.e;
FuzzerInjectionPoint(12);
        t10(a10);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
new C8(0.6669023696400264, v7);
FuzzerInjectionPoint(18);
const v15 = new C8(f2, f2);
FuzzerInjectionPoint(19);
const t18 = v15.constructor;
FuzzerInjectionPoint(20);
new t18();