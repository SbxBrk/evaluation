
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString(f0, f0);
FuzzerInjectionPoint(3);
    const v2 = /Q0k/ug;
FuzzerInjectionPoint(4);
    const v3 = v2.constructor;
FuzzerInjectionPoint(5);
    v3.$3 = v3;
FuzzerInjectionPoint(6);
    const v4 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(7);
    function f5() {
FuzzerInjectionPoint(8);
        return v1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Object.defineProperty(v4, "toString", { enumerable: true, value: f5 });
FuzzerInjectionPoint(11);
    v1.replace(v2, v4);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);