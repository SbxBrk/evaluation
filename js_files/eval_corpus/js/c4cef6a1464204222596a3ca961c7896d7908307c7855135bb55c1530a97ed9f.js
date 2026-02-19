
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return v1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = [1000000.0,0.07103845767067651,0.15660121729085474,2.220446049250313e-16];
FuzzerInjectionPoint(6);
    JSON.parse(JSON.stringify({ 1289516400: v4, maxByteLength: v1 }, v1, 2147483647), f2);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);