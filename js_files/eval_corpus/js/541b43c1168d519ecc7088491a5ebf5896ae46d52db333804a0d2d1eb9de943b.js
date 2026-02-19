
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        const v7 = v5 != (v5 - v5);
FuzzerInjectionPoint(4);
        const v10 = {

            [2745](a9) {
FuzzerInjectionPoint(6);
            },

        };
FuzzerInjectionPoint(8);
        v7 || v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f13() {
FuzzerInjectionPoint(11);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(12);
            const v15 = Array(a2);
FuzzerInjectionPoint(13);
            try { v15.forEach(v15); } catch (e) {}
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return Array;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f13();
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = f0();
FuzzerInjectionPoint(21);
f0(v18, v18, v18);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();