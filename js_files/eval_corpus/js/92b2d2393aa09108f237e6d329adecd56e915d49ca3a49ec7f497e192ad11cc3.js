
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint32Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
            v2[71];
FuzzerInjectionPoint(8);
            Date();
FuzzerInjectionPoint(9);
            a8 = C1;
FuzzerInjectionPoint(10);
            "p" + v11;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v17 = f7();
FuzzerInjectionPoint(15);
    f7(f7, v17, v17);
FuzzerInjectionPoint(16);
    return v17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3(f3, Uint32Array, v2);
FuzzerInjectionPoint(19);
const v20 = f3();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(21);
f3(Uint32Array, v2, v20);