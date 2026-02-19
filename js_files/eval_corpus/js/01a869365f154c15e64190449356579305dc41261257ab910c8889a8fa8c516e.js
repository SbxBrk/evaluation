
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let i6 = 0, i7 = 10;

        i7;

        (() => {
FuzzerInjectionPoint(7);
            const v10 = v0 % i7;
FuzzerInjectionPoint(8);
            const v14 = new Int32Array(--i7 | v10);
FuzzerInjectionPoint(9);
            v14[1073741823] = v14;
FuzzerInjectionPoint(10);
        })()) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(v0);
FuzzerInjectionPoint(15);
f2(f2);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();