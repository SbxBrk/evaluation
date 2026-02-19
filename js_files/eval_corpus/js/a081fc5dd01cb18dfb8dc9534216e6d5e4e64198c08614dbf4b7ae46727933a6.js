
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        const v4 = [536870912,4];
FuzzerInjectionPoint(6);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v4[7] / 0;
FuzzerInjectionPoint(9);
        class C8 {

            #n(a10, a11, a12, a13) {
FuzzerInjectionPoint(11);
            }

        }
FuzzerInjectionPoint(13);
        let v14;
FuzzerInjectionPoint(14);
        try { v14 = C8.apply(); } catch (e) {}
FuzzerInjectionPoint(15);
        return v14;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f3();
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
    return C0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
C0.toString = f2;
FuzzerInjectionPoint(22);
function f16() {
FuzzerInjectionPoint(23);
    C0.toString();
FuzzerInjectionPoint(24);
    return C0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f16();
FuzzerInjectionPoint(27);
f16();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(29);
f16();