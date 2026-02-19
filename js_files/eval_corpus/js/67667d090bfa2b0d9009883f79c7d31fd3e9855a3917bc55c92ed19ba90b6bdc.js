
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = new Int32Array(3069);
FuzzerInjectionPoint(4);
    function f8() {
FuzzerInjectionPoint(5);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
            const v10 = v7[v9];
FuzzerInjectionPoint(7);
            v0--;
FuzzerInjectionPoint(8);
            ~v10;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    try { f8(); } catch (e) {}
FuzzerInjectionPoint(12);
    f8();
FuzzerInjectionPoint(13);
    return v0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(v0, f1(v0, v0, f1), f1);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);