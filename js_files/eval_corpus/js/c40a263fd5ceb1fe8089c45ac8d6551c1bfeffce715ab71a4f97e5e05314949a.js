
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        class C4 extends Date {

            4;

        }
FuzzerInjectionPoint(6);
        let v5 = undefined;
FuzzerInjectionPoint(7);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
            v5--;
FuzzerInjectionPoint(9);
            const v8 = [a2,a2,a2,a2,a2];
FuzzerInjectionPoint(10);
            function f9() {
FuzzerInjectionPoint(11);
                return C4;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            try { v8.every(v6); } catch (e) {}
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f1;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f3();
FuzzerInjectionPoint(18);
    return f3;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1(f1);
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();