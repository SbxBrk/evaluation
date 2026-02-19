
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1,257,0,-5,45491,-732344230,364243770,536870888,129,2147483647];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v6 = Array(122);
FuzzerInjectionPoint(4);
    const v7 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(5);
    function f8(a9, a10) {
FuzzerInjectionPoint(6);
        a9[1];
FuzzerInjectionPoint(7);
        a9[1] = v0;
FuzzerInjectionPoint(8);
        return v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8(v7);
FuzzerInjectionPoint(11);
    f8(v6);
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);