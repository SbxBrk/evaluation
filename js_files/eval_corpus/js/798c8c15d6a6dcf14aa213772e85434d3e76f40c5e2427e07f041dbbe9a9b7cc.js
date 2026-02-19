
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        class C6 {

            #c = -5.778519726857723;

        }
FuzzerInjectionPoint(6);
        return -5.778519726857723;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v7;
FuzzerInjectionPoint(9);
    try { v7 = f4(); } catch (e) {}
FuzzerInjectionPoint(10);
    v7 <= v7;
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v9 = f0();
FuzzerInjectionPoint(14);
const v10 = f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v9, f0, v10);