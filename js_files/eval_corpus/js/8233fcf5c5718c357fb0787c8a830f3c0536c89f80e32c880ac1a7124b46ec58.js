
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString(f0);
FuzzerInjectionPoint(3);
    const v2 = /((?<a>.)\k<a>Vv?)/musi;
FuzzerInjectionPoint(4);
    v2.$3;
FuzzerInjectionPoint(5);
    const v4 = /xyz{1,}^xxx$/vsgiy;
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        return v1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v4, "toString", { enumerable: true, value: f5 });
FuzzerInjectionPoint(10);
    v1.replace(v2, v4);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);