
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = [7,-2147483648,-1709638802,1369172756,-12,512];
FuzzerInjectionPoint(4);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
            typeof v2;
FuzzerInjectionPoint(6);
            eval(a4);
FuzzerInjectionPoint(7);
            return f3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f3());
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);