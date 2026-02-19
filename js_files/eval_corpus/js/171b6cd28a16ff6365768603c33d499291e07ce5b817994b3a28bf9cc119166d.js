
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v10 = {

        o(a6, a7) {
FuzzerInjectionPoint(4);
            this.flatMap = Math;
FuzzerInjectionPoint(5);
            a6.flatMap();
FuzzerInjectionPoint(6);
            function f9() {
FuzzerInjectionPoint(7);
                return f9;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return f9;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    let v11;
FuzzerInjectionPoint(13);
    try { v11 = v10.o(); } catch (e) {}
FuzzerInjectionPoint(14);
    try { v10.o(); } catch (e) {}
FuzzerInjectionPoint(15);
    try { v10.o(); } catch (e) {}
FuzzerInjectionPoint(16);
    return v11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1(Math, f1, f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();