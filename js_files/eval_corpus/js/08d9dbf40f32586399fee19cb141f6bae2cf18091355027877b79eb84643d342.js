
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (const v2 in "2") {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
            function f4() {
FuzzerInjectionPoint(5);
                return f4;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            break;
FuzzerInjectionPoint(10);
        } catch(e5) {
FuzzerInjectionPoint(11);
            break;
FuzzerInjectionPoint(12);
        } finally {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return "2";
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);