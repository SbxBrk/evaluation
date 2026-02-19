
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\[\]\{\}\(\)\%\^\ ^66/mdgiy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = -v2;
FuzzerInjectionPoint(5);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(6);
        const v5 = new ArrayBuffer();
FuzzerInjectionPoint(7);
        const v7 = new DataView(v5);
FuzzerInjectionPoint(8);
        try { v7.setFloat64(v0, v3); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);