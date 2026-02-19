
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
            v8 * v8;
FuzzerInjectionPoint(6);
            function f11() {
FuzzerInjectionPoint(7);
                return f4;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v12;
FuzzerInjectionPoint(13);
    try { v12 = f4(); } catch (e) {}
FuzzerInjectionPoint(14);
    return v12;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0(), f0, f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);