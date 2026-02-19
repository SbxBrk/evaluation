
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-128,1,-4294967296];
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        v1[2];
FuzzerInjectionPoint(5);
        let v4 = 0;
FuzzerInjectionPoint(6);
        while ((() => {
FuzzerInjectionPoint(7);
                const v6 = v4 < 6;
FuzzerInjectionPoint(8);
                v6 && v6;
FuzzerInjectionPoint(9);
                return v6;
FuzzerInjectionPoint(10);
            })()) {
FuzzerInjectionPoint(11);
            v4++;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return v4;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f2();
FuzzerInjectionPoint(16);
    f2();
FuzzerInjectionPoint(17);
    return v1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);