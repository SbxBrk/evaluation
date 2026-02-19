
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        let v5 = 1820;
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
            v5 <<= 186;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
    return 186;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
new Int8Array(1347059901);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);