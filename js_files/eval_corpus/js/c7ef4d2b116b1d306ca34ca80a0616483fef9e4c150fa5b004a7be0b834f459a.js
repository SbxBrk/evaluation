
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-147.08067882244166,15596.14150902466,1000000000.0,343277.0641937924,1000.0,-0.0,279468.00862811855,5.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(4);
    const v5 = v4[0];
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        return f6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v4[0] = v5;
FuzzerInjectionPoint(9);
    return f6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);