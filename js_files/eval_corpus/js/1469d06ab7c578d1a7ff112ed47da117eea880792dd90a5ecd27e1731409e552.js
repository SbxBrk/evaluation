
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [836.8640873508939,2.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(4);
            let v3 = 10;
FuzzerInjectionPoint(5);
            v3--;
FuzzerInjectionPoint(6);
            return [0, v3];
FuzzerInjectionPoint(7);
        })();

        (() => {
FuzzerInjectionPoint(9);
            v0.e ^= i5;
FuzzerInjectionPoint(10);
            return i5;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();