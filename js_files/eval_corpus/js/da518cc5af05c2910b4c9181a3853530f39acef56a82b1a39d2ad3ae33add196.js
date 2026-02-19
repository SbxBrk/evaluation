
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        const v5 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(4);
        const v6 = [536870912,4];
FuzzerInjectionPoint(5);
        Math.log2(v6 >> 45324);
FuzzerInjectionPoint(6);
        v5.b = v5;
FuzzerInjectionPoint(7);
        return v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3(-4294967295);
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