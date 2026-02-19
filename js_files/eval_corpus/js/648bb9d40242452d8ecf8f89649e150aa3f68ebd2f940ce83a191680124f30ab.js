
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        const t2 = 3191;
FuzzerInjectionPoint(4);
        t2["p" + v5] = v5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(8);
            let v11 = 2349;
FuzzerInjectionPoint(9);
            for (; v11--;) {
FuzzerInjectionPoint(10);
                BigUint64Array[5] <<= 65536;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a4;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f8();
FuzzerInjectionPoint(16);
    return f8();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v16 = f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1(v16, 3191, f1);
FuzzerInjectionPoint(22);