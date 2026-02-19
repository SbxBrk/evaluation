
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Int32Array(3069);
FuzzerInjectionPoint(3);
    function f8() {
FuzzerInjectionPoint(4);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
            v7[v9];
FuzzerInjectionPoint(6);
            let v12 = 2349;
FuzzerInjectionPoint(7);
            for (; v12--;) {
FuzzerInjectionPoint(8);
                BigUint64Array[5] <<= 65536;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f8();
FuzzerInjectionPoint(13);
    f8();
FuzzerInjectionPoint(14);
    f8();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);