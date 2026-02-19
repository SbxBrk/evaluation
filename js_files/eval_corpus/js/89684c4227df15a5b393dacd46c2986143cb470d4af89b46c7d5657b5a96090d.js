
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let [,v3,v4,v5] = [6,1455324103,-20191,2147483648,16,-61915,-1719144849];
FuzzerInjectionPoint(3);
    if (v4) {
FuzzerInjectionPoint(4);
        [65536,-1,1073741823,-3,-1065572521];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0(f0));
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);