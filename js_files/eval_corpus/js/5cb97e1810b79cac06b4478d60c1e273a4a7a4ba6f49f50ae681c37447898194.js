
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        v1++;
FuzzerInjectionPoint(5);
    } while ((() => {
FuzzerInjectionPoint(6);
            const v4 = v1 < 5;
FuzzerInjectionPoint(7);
            const v5 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(8);
            const v6 = [348.8277428642059];
FuzzerInjectionPoint(9);
            function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(10);
                const v12 = { __proto__: v6 };
FuzzerInjectionPoint(11);
                return v5;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            return v4;
FuzzerInjectionPoint(14);
        })())
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);