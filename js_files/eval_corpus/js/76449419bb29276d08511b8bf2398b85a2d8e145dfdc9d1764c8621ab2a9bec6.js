
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1174);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
        let v9 = 268435440 / 268435440;
FuzzerInjectionPoint(5);
        v9--;
FuzzerInjectionPoint(6);
        v2[-v9];
FuzzerInjectionPoint(7);
        return a7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v14 = eval(v2);
FuzzerInjectionPoint(10);
    return f4(v14, v14, 1174);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);