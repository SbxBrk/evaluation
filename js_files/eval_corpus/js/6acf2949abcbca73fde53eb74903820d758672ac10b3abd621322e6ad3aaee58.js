
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        Reflect.propertyIsEnumerable(v4);
FuzzerInjectionPoint(4);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
            const v9 = ("55855").repeat(v4);
FuzzerInjectionPoint(6);
            v9.slice(v9);
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);