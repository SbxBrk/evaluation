
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9007199254740992,12,14,-220674161,-1514414336,-1,-9007199254740991,-699142605,-1,-16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        v0[v5] &= a4;
FuzzerInjectionPoint(5);
        const v7 = v5 != (v5 - v5);
FuzzerInjectionPoint(6);
        function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
            return a4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(10);
        v7 && v7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f1(f1(f1, v0, v0), v0, f1);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(f1, f1, v14);
FuzzerInjectionPoint(17);