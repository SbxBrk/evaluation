
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4294967296;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v4 = Math.log2();
FuzzerInjectionPoint(5);
    let v5 = ~v4;
FuzzerInjectionPoint(6);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
            return Math;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        v5 += v0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);