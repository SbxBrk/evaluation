
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(5);
            let v3 = 10;
FuzzerInjectionPoint(6);
            function f4() {
FuzzerInjectionPoint(7);
                return v3;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            C0[3597502031] = 0;
FuzzerInjectionPoint(10);
            v3--;
FuzzerInjectionPoint(11);
            return [0, v3];
FuzzerInjectionPoint(12);
        })();

        i6;

        ) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return C0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();