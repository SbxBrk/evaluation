
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        BigUint64Array[Symbol.isConcatSpreadable] = f6;
FuzzerInjectionPoint(6);
        const v10 = [Math,Math,Math];
FuzzerInjectionPoint(7);
        v10[Symbol] = C4;
FuzzerInjectionPoint(8);
        v10.concat(BigUint64Array).includes();
FuzzerInjectionPoint(9);
        return a1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Math.valueOf = f6;
FuzzerInjectionPoint(12);
    Math.log10(Math);
FuzzerInjectionPoint(13);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(14);
        return f0;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f14(f14, C4);
FuzzerInjectionPoint(17);
    return a3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v19 = f0(f0, f0, f0);
FuzzerInjectionPoint(20);
const v20 = f0(v19, v19, f0);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0(v19, v20, v19);