
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            -0;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        i6;

        (() => {
FuzzerInjectionPoint(8);
            const v9 = i5++;
FuzzerInjectionPoint(9);
            v9 * v9;
FuzzerInjectionPoint(10);
            i6--;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
        i5 % i5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const t15 = f0(f0);
FuzzerInjectionPoint(17);
t15();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();