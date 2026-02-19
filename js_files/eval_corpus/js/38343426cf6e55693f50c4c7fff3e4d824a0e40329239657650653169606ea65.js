
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    const v2 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(3);
    const v3 = [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        v2.length >>= 6042;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v3.valueOf = f4;
FuzzerInjectionPoint(8);
    v2.fill(6042, v3);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);