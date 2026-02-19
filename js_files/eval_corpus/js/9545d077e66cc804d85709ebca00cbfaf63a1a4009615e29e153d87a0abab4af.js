
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v6 = Math.log10(Math);
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        a10 / a10;
FuzzerInjectionPoint(7);
        let v12 = a10++;
FuzzerInjectionPoint(8);
        v12--;
FuzzerInjectionPoint(9);
        return a8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v14 = f7(f7, C4, v6);
FuzzerInjectionPoint(12);
    return v14(v14, C4, v14);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
f0(v16, v16, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();