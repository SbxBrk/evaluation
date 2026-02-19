
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let i5 = -14, i6 = v0;

        i6;

        (() => {
FuzzerInjectionPoint(7);
            i5--;
FuzzerInjectionPoint(8);
            const v10 = i5 && i6;
FuzzerInjectionPoint(9);
            v10 == v10;
FuzzerInjectionPoint(10);
            --i6;
FuzzerInjectionPoint(11);
            const v14 = new Int32Array();
FuzzerInjectionPoint(12);
            v14[8] = v14;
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
f2(v1);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();