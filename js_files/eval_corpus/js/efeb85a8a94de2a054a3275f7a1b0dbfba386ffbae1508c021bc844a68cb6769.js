
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acosh();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    for (let v7 = 0; v7 < 10; v7++) {
FuzzerInjectionPoint(4);
        let v8;
FuzzerInjectionPoint(5);
        try { v8 = ("55855").repeat(v1); } catch (e) {}
FuzzerInjectionPoint(6);
        v8.slice(v8);
FuzzerInjectionPoint(7);
        function f10() {
FuzzerInjectionPoint(8);
            const v13 = new Uint16Array();
FuzzerInjectionPoint(9);
            v13["-4096"];
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);