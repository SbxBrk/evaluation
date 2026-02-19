
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /gab|c/mdvsiy;
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 10; v1++) {
FuzzerInjectionPoint(3);
    v0["p" + v1] = v1;
FuzzerInjectionPoint(4);
    for (let [v4] of "p") {
FuzzerInjectionPoint(5);
        v0[v4] **= v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);