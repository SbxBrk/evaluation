
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.numeric = 129;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    [-1.5423471494965268e+308,-0.0,2.220446049250313e-16,-4.0,-885061.06041586,881.8461368175881,-7.273094279438414,-1000000000000.0,185.66745073781385];
FuzzerInjectionPoint(4);
    return ("undefined").constructor.fromCharCode(undefined).concat(a4).localeCompare(a5, Uint8Array, Uint8Array);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2, f2, f2);
FuzzerInjectionPoint(7);