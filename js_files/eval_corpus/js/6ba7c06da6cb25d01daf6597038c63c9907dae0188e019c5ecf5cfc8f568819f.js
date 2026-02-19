
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[4294967296,-8,127,-9007199254740992,-9223372036854775807,10,-14];
FuzzerInjectionPoint(2);
const v2 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(3);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
    return a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f4(v2, -1199707794);
FuzzerInjectionPoint(7);
for (let v11 = 0; v11 < 25; v11++) {
FuzzerInjectionPoint(8);
    for (let v12 = 0; v12 < 25; v12++) {
FuzzerInjectionPoint(9);
        const v13 = {};
FuzzerInjectionPoint(10);
        const v14 = {};
FuzzerInjectionPoint(11);
        Math[v9 + v12] = v12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);