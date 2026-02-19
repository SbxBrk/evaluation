
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        const v6 = v4[v5];
FuzzerInjectionPoint(8);
        let v7 = !v6;
FuzzerInjectionPoint(9);
        ++v7;
FuzzerInjectionPoint(10);
        let v9 = !v6;
FuzzerInjectionPoint(11);
        -(v9++);
FuzzerInjectionPoint(12);
        [v6];
FuzzerInjectionPoint(13);
        v4.flat();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);