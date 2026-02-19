
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -163530867;
FuzzerInjectionPoint(3);
    v1--;
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        a4 / a4;
FuzzerInjectionPoint(6);
        return v1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f3.propertyIsEnumerable();
FuzzerInjectionPoint(9);
    -(-f3(v1));
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);