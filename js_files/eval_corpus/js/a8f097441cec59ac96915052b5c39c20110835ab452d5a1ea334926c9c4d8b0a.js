
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4n;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = (103)[7];
FuzzerInjectionPoint(4);
    g = v4;
FuzzerInjectionPoint(5);
    let v6;
FuzzerInjectionPoint(6);
    try { v6 = g(); } catch (e) {}
FuzzerInjectionPoint(7);
    switch (-4.0) {

        case v6:
FuzzerInjectionPoint(9);
            v0 = v4;
FuzzerInjectionPoint(10);
            break;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();