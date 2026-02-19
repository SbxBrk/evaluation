
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.7976931348623157e+308,-4.0,-4.2175881447095165,NaN,9.488495122270616e+306,0.815559973799258,-1000000000.0,1000.0,1000.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
v0.g = v0;
FuzzerInjectionPoint(3);
v0[7] = v0;
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1.caller;
FuzzerInjectionPoint(8);