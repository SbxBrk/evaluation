
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\[\]\{\}\(\)\%\^\ ^66/mdgiy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(5);
        function f4() {
FuzzerInjectionPoint(6);
            return ArrayBuffer;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v5 = new ArrayBuffer();
FuzzerInjectionPoint(9);
        const v7 = new DataView(v5);
FuzzerInjectionPoint(10);
        try { v7.setBigUint64(DataView, v2); } catch (e) {}
FuzzerInjectionPoint(11);
        try { v7.setFloat64(v0); } catch (e) {}
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
const t14 = f1();
FuzzerInjectionPoint(17);
t14();
FuzzerInjectionPoint(18);