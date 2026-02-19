
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        try { ArrayBuffer.apply("includes", v2); } catch (e) {}
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);