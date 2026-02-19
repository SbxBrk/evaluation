
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    for (let i6 = 0, i7 = f0;

        i7;

        (() => {
FuzzerInjectionPoint(8);
            --i7;
FuzzerInjectionPoint(9);
            const v12 = new Int32Array();
FuzzerInjectionPoint(10);
            v12[1073741823] = v12;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(f3);
FuzzerInjectionPoint(16);
f3(f3);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();