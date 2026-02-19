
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
        ++v8;
FuzzerInjectionPoint(7);
        const t5 = "55855";
FuzzerInjectionPoint(8);
        t5[C0] *= v2 + v8;
FuzzerInjectionPoint(9);
        const v11 = ("55855").repeat();
FuzzerInjectionPoint(10);
        const v12 = v11.slice(v11);
FuzzerInjectionPoint(11);
        function f13() {
FuzzerInjectionPoint(12);
            return v12;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4("55855", 15, "55855");
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
f4("55855", C0, f4);