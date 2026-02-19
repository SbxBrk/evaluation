
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 16n;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    const v7 = ~true;
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(7);
            function f13(a14, a15) {
FuzzerInjectionPoint(8);
                a9?.[10];
FuzzerInjectionPoint(9);
                Math.fround();
FuzzerInjectionPoint(10);
                Math.log10(v12);
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f13(v7);
FuzzerInjectionPoint(13);
            "p" + v12;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return v4;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f8(a2);
FuzzerInjectionPoint(18);
    f8();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v26 = f0(f0, f0, f0(f0, f0, f0));
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0(v26, f0, v26);
FuzzerInjectionPoint(23);