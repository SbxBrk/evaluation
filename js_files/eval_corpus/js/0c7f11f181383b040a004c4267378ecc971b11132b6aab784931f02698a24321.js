
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    o(a2, a3) {
FuzzerInjectionPoint(3);
        function* f4(a5, a6) {
FuzzerInjectionPoint(4);
            new a3(a5, this, a5, a5, ...a6);
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f4(a3, f4);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v9 = new C0();
FuzzerInjectionPoint(11);
function f10(a11) {
FuzzerInjectionPoint(12);
    for (let [i16, i17] = (() => {
FuzzerInjectionPoint(13);
            v9["o"]();
FuzzerInjectionPoint(14);
            return [0, 10];
FuzzerInjectionPoint(15);
        })();

        i17--, i17;

        ) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return a11;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f10(f10());
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(23);
f10();