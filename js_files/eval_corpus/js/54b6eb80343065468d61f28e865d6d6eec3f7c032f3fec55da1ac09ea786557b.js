
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends WeakSet {

    6;

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    let v8 = 10;
FuzzerInjectionPoint(7);
    v8 % v8;
FuzzerInjectionPoint(8);
    v8--;
FuzzerInjectionPoint(9);
    v3[6] = v3;
FuzzerInjectionPoint(10);
    const v11 = v3.constructor;
FuzzerInjectionPoint(11);
    try { new v11(); } catch (e) {}
FuzzerInjectionPoint(12);
    -(v8 / v8);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(WeakSet, WeakSet, C2);
FuzzerInjectionPoint(15);
const v16 = f4();
FuzzerInjectionPoint(16);
v3[v16] >>= -8.04792996279193;
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4(v16, -8.04792996279193, f4);