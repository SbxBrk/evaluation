
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    Date();
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        const v5 = v1[v4];
FuzzerInjectionPoint(6);
        const v8 = [/(aT)/mudgiy];
FuzzerInjectionPoint(7);
        const v9 = { arguments: v8, type: "function" };
FuzzerInjectionPoint(8);
        v5 * v5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return Date;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);