
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        let v6 = 0;
FuzzerInjectionPoint(4);
        while ((() => {
FuzzerInjectionPoint(5);
                let v7 = 7;
FuzzerInjectionPoint(6);
                v7--;
FuzzerInjectionPoint(7);
                return v6;
FuzzerInjectionPoint(8);
            })()) {
FuzzerInjectionPoint(9);
            v6++;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v10 = v5--;
FuzzerInjectionPoint(12);
        function* f11(a12, a13) {
FuzzerInjectionPoint(13);
            return f11;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f11(-11355n, v10, a4);
FuzzerInjectionPoint(16);
        v5++;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = f1();
FuzzerInjectionPoint(21);
f1(v16, -11355n, v16);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);