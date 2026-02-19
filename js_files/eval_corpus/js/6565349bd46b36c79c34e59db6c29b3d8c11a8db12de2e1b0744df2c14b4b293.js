
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        const v6 = new Int16Array(a3, v5, v5);
FuzzerInjectionPoint(4);
        v6[622] %= v5;
FuzzerInjectionPoint(5);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
            return a2;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        ("m").endsWith(v5);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return Int16Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f1(Int16Array, f1, Int16Array);
FuzzerInjectionPoint(13);
f1(v13, Int16Array, v13);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);