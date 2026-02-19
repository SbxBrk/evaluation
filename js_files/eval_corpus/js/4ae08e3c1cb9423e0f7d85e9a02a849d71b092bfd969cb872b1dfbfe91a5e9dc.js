
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        for (let i9 = 0, i10 = 10;

            i10;

            (() => {
FuzzerInjectionPoint(6);
                let v13 = [536870912,4];
FuzzerInjectionPoint(7);
                v13--;
FuzzerInjectionPoint(8);
            })()) {
FuzzerInjectionPoint(9);
            i10 /= 1000;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a5;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f3(f0, f3, f0);
FuzzerInjectionPoint(14);
    return 1000;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();