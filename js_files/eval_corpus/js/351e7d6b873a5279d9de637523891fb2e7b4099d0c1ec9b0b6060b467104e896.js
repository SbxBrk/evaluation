
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString(f0, f0, f0, f0);
FuzzerInjectionPoint(3);
    const v2 = /((?<a>.)\k<a>Vv?)/musi;
FuzzerInjectionPoint(4);
    v2.$2 = v2;
FuzzerInjectionPoint(5);
    const v3 = /xyz{1,}^xxx$/vsgiy;
FuzzerInjectionPoint(6);
    function f4() {
FuzzerInjectionPoint(7);
        return v1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v3, "toString", { enumerable: true, value: f4 });
FuzzerInjectionPoint(10);
    v1.replace(v2, v3);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);