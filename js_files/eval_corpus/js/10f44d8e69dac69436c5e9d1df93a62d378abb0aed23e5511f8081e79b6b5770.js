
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
        let v10 = v2 + v8;
FuzzerInjectionPoint(8);
        C0[15] = typeof a6 === "bigint";
FuzzerInjectionPoint(9);
        v10--;
FuzzerInjectionPoint(10);
        const v15 = ("55855").repeat();
FuzzerInjectionPoint(11);
        v15.slice(v15);
FuzzerInjectionPoint(12);
        function f17() {
FuzzerInjectionPoint(13);
            return v8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v18 = f4("55855", C0, "55855");
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(21);
f4("55855", 15, v18);