
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        let v2 = -4294967295;
FuzzerInjectionPoint(5);
        v2--;
FuzzerInjectionPoint(6);
        const v5 = ([536870912,4]).constructor;
FuzzerInjectionPoint(7);
        try { v5(v2); } catch (e) {}
FuzzerInjectionPoint(8);
        v1++;
FuzzerInjectionPoint(9);
    } while (v1 < 4)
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