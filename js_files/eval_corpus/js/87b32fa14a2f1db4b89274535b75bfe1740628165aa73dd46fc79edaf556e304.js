
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Float32Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v4 = Math.acosh();
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
        v2[11] = v11;
FuzzerInjectionPoint(8);
        let v12;
FuzzerInjectionPoint(9);
        try { v12 = ("55855").repeat(v4); } catch (e) {}
FuzzerInjectionPoint(10);
        v12.slice(v12);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f7(1, f7);
FuzzerInjectionPoint(15);
const v15 = v14();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(17);
f7(v15, Math, v14);