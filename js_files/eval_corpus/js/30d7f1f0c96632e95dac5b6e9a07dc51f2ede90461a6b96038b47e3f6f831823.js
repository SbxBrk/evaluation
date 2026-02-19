
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = "valueOf";
FuzzerInjectionPoint(2);
let v4 = 6;
FuzzerInjectionPoint(3);
with (11) {
FuzzerInjectionPoint(4);
    v4 -= 1073741825;
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        [v2,v4,...v5] = "-6147";
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);