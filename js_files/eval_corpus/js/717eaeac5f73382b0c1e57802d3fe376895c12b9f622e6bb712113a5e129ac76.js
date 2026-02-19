
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(5);
            -14 - -14;
FuzzerInjectionPoint(6);
            return [-14, v0];
FuzzerInjectionPoint(7);
        })();

        i7;

        (() => {
FuzzerInjectionPoint(10);
            i6 && i7;
FuzzerInjectionPoint(11);
            --i7;
FuzzerInjectionPoint(12);
            const v13 = new Int32Array();
FuzzerInjectionPoint(13);
            v13[8] = v13;
FuzzerInjectionPoint(14);
        })()) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(21);
f2();