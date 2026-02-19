
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v2 = new Uint8Array(809, 809, 809);
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        return this.isNaN(v2[809]);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);