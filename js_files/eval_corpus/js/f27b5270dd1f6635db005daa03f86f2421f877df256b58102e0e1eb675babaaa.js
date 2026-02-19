
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-128,1,-4294967296];
FuzzerInjectionPoint(3);
    v1[1] = v1;
FuzzerInjectionPoint(4);
    function f2() {
FuzzerInjectionPoint(5);
        v1[2];
FuzzerInjectionPoint(6);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
            return f4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        let v8 = 0;
FuzzerInjectionPoint(10);
        while ((() => {
FuzzerInjectionPoint(11);
                const v10 = v8 < 6;
FuzzerInjectionPoint(12);
                v10 && v10;
FuzzerInjectionPoint(13);
                return v10;
FuzzerInjectionPoint(14);
            })()) {
FuzzerInjectionPoint(15);
            v8++;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return f2;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f2();
FuzzerInjectionPoint(20);
    f2();
FuzzerInjectionPoint(21);
    return f2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);