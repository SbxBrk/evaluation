
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.set(Reflect);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v4 = Symbol.toStringTag;
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        const v6 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(6);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
            v4 = Symbol;
FuzzerInjectionPoint(8);
            v6[8] |= 0;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return v6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
    return f5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);