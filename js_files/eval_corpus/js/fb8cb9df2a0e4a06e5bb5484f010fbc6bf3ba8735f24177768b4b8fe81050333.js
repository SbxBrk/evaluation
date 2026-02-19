
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = C0.constructor;
FuzzerInjectionPoint(4);
const v3 = new Float32Array(C0, v1);
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        const v7 = v6 < v6;
FuzzerInjectionPoint(9);
        const v8 = v6 - v6;
FuzzerInjectionPoint(10);
        -v6 * v8;
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
        const v11 = [];
FuzzerInjectionPoint(13);
        try { v11.findLastIndex(v3); } catch (e) {}
FuzzerInjectionPoint(14);
        const v13 = v5 != v3;
FuzzerInjectionPoint(15);
        C0 && v13;
FuzzerInjectionPoint(16);
        v1 && v11;
FuzzerInjectionPoint(17);
        v7 && v13;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f4;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
const t20 = f4();
FuzzerInjectionPoint(23);
t20();