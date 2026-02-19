
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        return v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = [1000000.0,0.07103845767067651,0.15660121729085474,2.220446049250313e-16];
FuzzerInjectionPoint(7);
    const v8 = { 1289516400: v7 };
FuzzerInjectionPoint(8);
    v8.toJSON = v2;
FuzzerInjectionPoint(9);
    const v10 = JSON.stringify(v8, v4, 2147483647);
FuzzerInjectionPoint(10);
    const v11 = [-1.0];
FuzzerInjectionPoint(11);
    Array.fromAsync().then(v11, Array);
FuzzerInjectionPoint(12);
    JSON.parse(v10, f5);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);