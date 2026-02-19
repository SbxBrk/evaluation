
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = new Int8Array();
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 25; v4++) {
FuzzerInjectionPoint(4);
        v3["p" + v4] = v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    v7.toJSON = v3;
FuzzerInjectionPoint(8);
    return JSON.parse(JSON.stringify(v7));
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);