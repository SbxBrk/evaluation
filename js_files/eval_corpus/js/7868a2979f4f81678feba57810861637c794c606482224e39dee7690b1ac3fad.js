
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = 15 === 15;
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        const v9 = ++v8;
FuzzerInjectionPoint(7);
        let v10 = v2 + v8;
FuzzerInjectionPoint(8);
        v10--;
FuzzerInjectionPoint(9);
        const t7 = "55855";
FuzzerInjectionPoint(10);
        t7[C0] *= v10;
FuzzerInjectionPoint(11);
        const v12 = ("55855").repeat(v9);
FuzzerInjectionPoint(12);
        v12.slice(v12);
FuzzerInjectionPoint(13);
        function f14() {
FuzzerInjectionPoint(14);
            return "55855";
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return C0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
f4(f4, v2, "55855");
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(22);
f4();