
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = BigUint64Array[185];
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        for (let i12 = 0, i13 = 10;

            (() => {
FuzzerInjectionPoint(6);
                const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
                try { v14.forEach(); } catch (e) {}
FuzzerInjectionPoint(8);
                return i13;
FuzzerInjectionPoint(9);
            })();

            i13--) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a7;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f6(a3, v5, BigUint64Array);
FuzzerInjectionPoint(15);
    f6();
FuzzerInjectionPoint(16);
    return f6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1(f1, BigUint64Array, f1);
FuzzerInjectionPoint(19);
const v24 = f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1(v24, BigUint64Array, v24);