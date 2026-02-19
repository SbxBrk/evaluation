
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(6);
            f0 & 873232.1526888965;
FuzzerInjectionPoint(7);
            return [0, 10];
FuzzerInjectionPoint(8);
        })();

        i12 < i13;

        ~i12, -i13, i12++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Array().findIndex(f3);
FuzzerInjectionPoint(13);
    return a4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v24 = f3(f3);
FuzzerInjectionPoint(16);
const v25 = v24(f3, v24, v24);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
f3(f3, f0, v25);