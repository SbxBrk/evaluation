
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        const v2 = [536870912,4];
FuzzerInjectionPoint(5);
        try { v2(); } catch (e) {}
FuzzerInjectionPoint(6);
        v1++;
FuzzerInjectionPoint(7);
    } while ((() => {
FuzzerInjectionPoint(8);
            function f5(a6, a7) {
FuzzerInjectionPoint(9);
                let v8 = 0;
FuzzerInjectionPoint(10);
                for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(11);
                    v8++;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                Array(v8);
FuzzerInjectionPoint(14);
                return Array;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            f5(f0, f5);
FuzzerInjectionPoint(17);
            f5();
FuzzerInjectionPoint(18);
            return v1 < 4;
FuzzerInjectionPoint(19);
        })())
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f0());
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);