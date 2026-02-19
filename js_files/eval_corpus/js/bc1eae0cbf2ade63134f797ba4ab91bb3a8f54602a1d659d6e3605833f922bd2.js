
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
([64,7,1000,-9007199254740991,751849332,873959149,128]).constructor;
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    [101,v4.length];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5();
FuzzerInjectionPoint(7);
f5();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);