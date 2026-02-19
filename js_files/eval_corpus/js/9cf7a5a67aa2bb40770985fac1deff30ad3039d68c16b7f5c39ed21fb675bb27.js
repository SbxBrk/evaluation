
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        v3.fill(v3);
FuzzerInjectionPoint(5);
        const v5 = v3.pop();
FuzzerInjectionPoint(6);
        let v6;
FuzzerInjectionPoint(7);
        try { v6 = v5.every(v5); } catch (e) {}
FuzzerInjectionPoint(8);
        return v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0);
FuzzerInjectionPoint(18);