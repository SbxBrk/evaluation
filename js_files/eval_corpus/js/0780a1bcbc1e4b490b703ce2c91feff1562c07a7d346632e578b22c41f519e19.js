
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-13,-9007199254740992,1296911926,-4294967296,2147483649,-6];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    const v2 = v0[v1];
FuzzerInjectionPoint(4);
    Number.parseInt(v2 + v2);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);