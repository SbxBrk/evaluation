
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-865879.4747004735];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v4 = v1.__proto__;
FuzzerInjectionPoint(5);
        try { v4.forEach(3); } catch (e) {}
FuzzerInjectionPoint(6);
        [v4,v4,v4,v4,v4];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return 3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);