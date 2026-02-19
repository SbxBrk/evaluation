
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 15;
FuzzerInjectionPoint(3);
    class C2 {

        constructor(a4, a5) {
FuzzerInjectionPoint(5);
            function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
                class C10 {

                }
FuzzerInjectionPoint(8);
                v1++;
FuzzerInjectionPoint(9);
                function f12(a13) {
FuzzerInjectionPoint(10);
                    return C10;
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                return f6;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
            f6(this, v1, f0);
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    new C2();
FuzzerInjectionPoint(19);
    const v16 = new C2();
FuzzerInjectionPoint(20);
    return v16;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();