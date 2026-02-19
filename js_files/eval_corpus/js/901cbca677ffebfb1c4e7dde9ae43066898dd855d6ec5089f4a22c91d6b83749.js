
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
function* f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    v0 = 0.1448691127490499;
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
        return f7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let v8 = 5;
FuzzerInjectionPoint(8);
    --v8;
FuzzerInjectionPoint(9);
    var b = 160;
FuzzerInjectionPoint(10);
    return b;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);