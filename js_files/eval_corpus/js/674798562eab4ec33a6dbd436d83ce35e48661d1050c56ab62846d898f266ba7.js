
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    try { (4294967296).toExponential(4294967296); } catch (e) {}
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        const v5 = v4 >>> v4;
FuzzerInjectionPoint(6);
        v5 >>> v5;
FuzzerInjectionPoint(7);
        let v7 = v1[v4];
FuzzerInjectionPoint(8);
        v7++;
FuzzerInjectionPoint(9);
        [v7];
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return 4294967296;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);