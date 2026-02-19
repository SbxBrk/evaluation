
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
function* f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    new Date(v0 = 0.1448691127490499);
FuzzerInjectionPoint(4);
    function f9(a10) {
FuzzerInjectionPoint(5);
        return a10;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(8);
    let v11 = 5;
FuzzerInjectionPoint(9);
    --v11;
FuzzerInjectionPoint(10);
    function f13() {
FuzzerInjectionPoint(11);
        return a6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f13();
FuzzerInjectionPoint(14);
    return f2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f2();
FuzzerInjectionPoint(17);
f2(f2, v15, v0, v15);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2(0.1448691127490499, 0.1448691127490499, v0, v15);
FuzzerInjectionPoint(20);