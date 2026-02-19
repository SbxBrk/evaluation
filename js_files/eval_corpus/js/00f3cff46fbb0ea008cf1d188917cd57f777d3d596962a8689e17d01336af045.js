
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();
FuzzerInjectionPoint(2);
const v5 = new Int32Array(Math, 4);
FuzzerInjectionPoint(3);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
    a8.length;
FuzzerInjectionPoint(5);
    for (let v11 = 0; v11 < 25; v11++) {
FuzzerInjectionPoint(6);
        let v12;
FuzzerInjectionPoint(7);
        try { v12 = ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(8);
        v12.slice(v12);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(4, f6);
FuzzerInjectionPoint(13);
const v15 = f6(v5, v5);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
f6(f6, v15);
FuzzerInjectionPoint(16);