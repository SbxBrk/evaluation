
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = Math.acosh();
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
        const v9 = ("55855").repeat(v1);
FuzzerInjectionPoint(6);
        v9.slice(v9).toString();
FuzzerInjectionPoint(7);
        function f12() {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);