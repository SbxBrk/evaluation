
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = f0.toLocaleString().replace(/Q0k/mds, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(3);
    let v5 = 0;
FuzzerInjectionPoint(4);
    v5++;
FuzzerInjectionPoint(5);
    const v7 = v4.split;
FuzzerInjectionPoint(6);
    const v8 = v7.constructor;
FuzzerInjectionPoint(7);
    try { v8(v4); } catch (e) {}
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);