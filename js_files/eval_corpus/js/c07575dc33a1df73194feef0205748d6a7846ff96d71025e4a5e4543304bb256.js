
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [f2,f2,f2,f2];
FuzzerInjectionPoint(3);
    Math.log(52153);
FuzzerInjectionPoint(4);
    Math.sin(v3);
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
if (!(3 < Int8Array)) {
FuzzerInjectionPoint(11);
    let v12 = 6;
FuzzerInjectionPoint(12);
    with (11) {
FuzzerInjectionPoint(13);
        v12 -= 13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);