
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
            Array(v3 >>> v3);
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
    const v8 = `
FuzzerInjectionPoint(11);
        function f9(a10, a11) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    `;
FuzzerInjectionPoint(14);
    eval(v8);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);