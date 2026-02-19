
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f4(a5, a6) {
FuzzerInjectionPoint(4);
            const v8 = Math.constructor;
FuzzerInjectionPoint(5);
            const v9 = v8.is(a6, -0.0);
FuzzerInjectionPoint(6);
            v8.entries(Int16Array).toSpliced(v9);
FuzzerInjectionPoint(7);
            eval(a5);
FuzzerInjectionPoint(8);
            return v8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f4();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
v15();
FuzzerInjectionPoint(18);