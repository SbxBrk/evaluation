
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    const v5 = `bigint${v4}-2${v4}x4Mx${4294967296}Osvx${f0}join`;
FuzzerInjectionPoint(4);
    let v6;
FuzzerInjectionPoint(5);
    try { v6 = v5.search(v5); } catch (e) {}
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);