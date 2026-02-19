
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/7Nar[a-zA-Z0-9]2[xyz]/ui;
FuzzerInjectionPoint(2);
function f22() {
FuzzerInjectionPoint(3);
    function f24(a25) {
FuzzerInjectionPoint(4);
        a25 & a25;
FuzzerInjectionPoint(5);
        return -4294967295;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v27 = f24(-4294967295);
FuzzerInjectionPoint(8);
    v27 - v27;
FuzzerInjectionPoint(9);
    return v27;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f22();
FuzzerInjectionPoint(12);
f22();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(14);
f22();
FuzzerInjectionPoint(15);