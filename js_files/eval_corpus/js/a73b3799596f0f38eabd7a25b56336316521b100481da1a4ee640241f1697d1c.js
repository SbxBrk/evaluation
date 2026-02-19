
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1624924730 - 1624924730;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = -v1;
FuzzerInjectionPoint(5);
    const v5 = v4 + v4;
FuzzerInjectionPoint(6);
    const v12 = {

        n(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
            a7.fill(v5);
FuzzerInjectionPoint(9);
            return a10;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();