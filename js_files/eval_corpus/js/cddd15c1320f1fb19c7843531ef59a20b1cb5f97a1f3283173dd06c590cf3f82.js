
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f2.g = f2;
FuzzerInjectionPoint(4);
class C7 {

}
FuzzerInjectionPoint(6);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
    a11 ?? a11;
FuzzerInjectionPoint(8);
    const v16 = !(!({}).isPrototypeOf());
FuzzerInjectionPoint(9);
    v16 ^ v16;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8();
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(14);
f8();