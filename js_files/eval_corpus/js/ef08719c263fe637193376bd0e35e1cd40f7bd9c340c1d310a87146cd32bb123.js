
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        let [,v5,v6,v7] = [536870912,4];
FuzzerInjectionPoint(4);
        if (v6) {
FuzzerInjectionPoint(5);
            [65536,-1,1073741823,-3,-1065572521];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2(f0);
FuzzerInjectionPoint(10);
    const v10 = f2(f2);
FuzzerInjectionPoint(11);
    f2(f2);
FuzzerInjectionPoint(12);
    for (const v13 in "toTimeString") {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
f0(f0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);