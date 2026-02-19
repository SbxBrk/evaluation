
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        let v5;
FuzzerInjectionPoint(5);
        try { v5 = v4.reduce(Float32Array); } catch (e) {}
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
            v6 % v6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return v5;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
    return f3();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(Float32Array);
FuzzerInjectionPoint(18);