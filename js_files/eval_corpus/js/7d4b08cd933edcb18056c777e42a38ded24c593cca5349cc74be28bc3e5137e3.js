
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(5);
            0 ^ 0;
FuzzerInjectionPoint(6);
            return [0, v0];
FuzzerInjectionPoint(7);
        })();

        i7;

        (() => {
FuzzerInjectionPoint(10);
            --i7;
FuzzerInjectionPoint(11);
            const v12 = new Int32Array();
FuzzerInjectionPoint(12);
            v12[1073741823] = v12;
FuzzerInjectionPoint(13);
        })()) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();