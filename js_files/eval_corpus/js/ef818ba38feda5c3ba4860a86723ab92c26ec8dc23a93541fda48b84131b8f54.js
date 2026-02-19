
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
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(7);
            const v16 = new Int8Array(a14);
FuzzerInjectionPoint(8);
            const t7 = v16.constructor;
FuzzerInjectionPoint(9);
            const v18 = new t7(f11);
FuzzerInjectionPoint(10);
            function f20(a21, a22, a23) {
FuzzerInjectionPoint(11);
                v18[536870889] %= 1;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f20(f11);
FuzzerInjectionPoint(14);
            %OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(15);
            return v16;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f11(f11, f11, f11);
FuzzerInjectionPoint(18);
        const v26 = f11();
FuzzerInjectionPoint(19);
        f11(v26, v26, f11);
FuzzerInjectionPoint(20);
        for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(21);
            v2[71];
FuzzerInjectionPoint(22);
            Date();
FuzzerInjectionPoint(23);
            "p" + v28;
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        return a4;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    const v34 = f7();
FuzzerInjectionPoint(28);
    f7(f7, f7, a5);
FuzzerInjectionPoint(29);
    return v34;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f3();
FuzzerInjectionPoint(32);
f3();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(34);
f3(v2, C1, Uint32Array);