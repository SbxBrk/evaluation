
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        class C7 {

            9 = 4294967295n;

        }
FuzzerInjectionPoint(6);
        const v8 = [-1.0];
FuzzerInjectionPoint(7);
        Array.fromAsync().then(v8, Array);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new Promise(f2);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();