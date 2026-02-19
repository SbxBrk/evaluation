
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let i6 = -9007199254740990, i7 = 10;

        i7;

        (() => {
FuzzerInjectionPoint(7);
            const v13 = new Int32Array(--i7 + v0);
FuzzerInjectionPoint(8);
            v13[1073741823] = v13;
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(v0);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();