
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(6);
    f2();
FuzzerInjectionPoint(7);
    function f4() {
FuzzerInjectionPoint(8);
        const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
        try { Int16Array.findIndex(); } catch (e) {}
FuzzerInjectionPoint(10);
        const v8 = v5.at();
FuzzerInjectionPoint(11);
        v8 >> v8;
FuzzerInjectionPoint(12);
        const v11 = new Int32Array(127);
FuzzerInjectionPoint(13);
        v11[3] = v11;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(16);
    f4();
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);