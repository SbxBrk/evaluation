
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v4 = Math.acosh(Uint8ClampedArray);
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(7);
        v2[11] = v10 / v10;
FuzzerInjectionPoint(8);
        let v12;
FuzzerInjectionPoint(9);
        try { v12 = ("55855").repeat(v4); } catch (e) {}
FuzzerInjectionPoint(10);
        v12.slice(v12);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f6();
FuzzerInjectionPoint(15);
const v15 = f6();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(v15, v14, v4);