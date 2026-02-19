
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
[];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    try { a6(); } catch (e) {}
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        try { ("55855").replaceAll(); } catch (e) {}
FuzzerInjectionPoint(8);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
            function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
                function f15(a16, a17, a18) {
FuzzerInjectionPoint(11);
                    `Tjn${-2053101372}setMonth`;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                f15();
FuzzerInjectionPoint(14);
                f15();
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            f11(f11, f11);
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        while (0 < 0) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        ("55855").slice("55855");
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return a6;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const t23 = f4(4, f4);
FuzzerInjectionPoint(25);
t23();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(27);
f4();