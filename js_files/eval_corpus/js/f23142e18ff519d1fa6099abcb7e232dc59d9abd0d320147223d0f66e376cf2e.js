
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(5);
        v3.at();
FuzzerInjectionPoint(6);
        Object.defineProperty(v3, 10, { get: Date, set: Symbol });
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
const t9 = f2();
FuzzerInjectionPoint(12);
t9();
FuzzerInjectionPoint(13);