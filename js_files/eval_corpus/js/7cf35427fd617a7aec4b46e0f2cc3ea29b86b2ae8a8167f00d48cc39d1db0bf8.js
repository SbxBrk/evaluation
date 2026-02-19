
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(5);
            0 + 0;
FuzzerInjectionPoint(6);
            return [0, 10];
FuzzerInjectionPoint(7);
        })();

        i8 < i9;

        i8++, i9--) {
FuzzerInjectionPoint(10);
        i8 * i9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v18 = f2(C1, f2);
FuzzerInjectionPoint(15);
const v19 = v18("setFullYear", v18);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
v19();