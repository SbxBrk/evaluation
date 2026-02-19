
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString();
FuzzerInjectionPoint(3);
    const v2 = /Q0k/ug;
FuzzerInjectionPoint(4);
    const v3 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        return v1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    Object.defineProperty(v3, "toString", { enumerable: true, value: f4 });
FuzzerInjectionPoint(9);
    v1.replace(v2, v3);
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);