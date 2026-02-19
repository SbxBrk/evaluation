
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [-128,1,-4294967296];
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        v2[2];
FuzzerInjectionPoint(5);
        let v5 = 0;
FuzzerInjectionPoint(6);
        while ((() => {
FuzzerInjectionPoint(7);
                const v7 = v5 < 6;
FuzzerInjectionPoint(8);
                v7 && v7;
FuzzerInjectionPoint(9);
                return v7;
FuzzerInjectionPoint(10);
            })()) {
FuzzerInjectionPoint(11);
            v5++;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return v5;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f3();
FuzzerInjectionPoint(16);
    f3();
FuzzerInjectionPoint(17);
    return v2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const t18 = f1();
FuzzerInjectionPoint(20);
t18[7] ^= 3;
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);