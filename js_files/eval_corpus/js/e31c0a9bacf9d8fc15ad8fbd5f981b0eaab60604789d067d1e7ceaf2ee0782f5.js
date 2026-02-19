
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = Math.fround(i4);
FuzzerInjectionPoint(6);
            --i5;
FuzzerInjectionPoint(7);
            const v12 = new Int32Array(i4);
FuzzerInjectionPoint(8);
            function f13(a14) {
FuzzerInjectionPoint(9);
                return a2;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            v12.toString = f13;
FuzzerInjectionPoint(12);
            function f15(a16) {
FuzzerInjectionPoint(13);
                return v9;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            v12[-1] = v12;
FuzzerInjectionPoint(16);
        })()) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return 2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
const v20 = f1();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
f1(v20);