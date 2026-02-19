
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            let v9;
FuzzerInjectionPoint(6);
            try { v9 = Math.asinh(i5); } catch (e) {}
FuzzerInjectionPoint(7);
            v9 / v9;
FuzzerInjectionPoint(8);
            --i5;
FuzzerInjectionPoint(9);
            const v13 = new Int32Array();
FuzzerInjectionPoint(10);
            v13[8] = v13;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return 2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(2);
FuzzerInjectionPoint(16);
const v17 = f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v17);