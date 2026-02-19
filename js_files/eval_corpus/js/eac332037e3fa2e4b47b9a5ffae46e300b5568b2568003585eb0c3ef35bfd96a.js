
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1073741825,-3,1525812518,-2147483649,9436];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
function f4(a5, a6) {

    a6[16] = a6;
FuzzerInjectionPoint(7);
    a5[16] = a5;
FuzzerInjectionPoint(8);
    return { [a5]: C2 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(v3, C2);
FuzzerInjectionPoint(11);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(13);
        f4(this, v3);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
        f4(this, v3);
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C9(v3);