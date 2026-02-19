
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-3];
FuzzerInjectionPoint(2);
new Float32Array();
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f10();
FuzzerInjectionPoint(7);
new Float64Array();
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(11);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(12);
        v14[v18];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f13();
FuzzerInjectionPoint(16);
f13();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(18);
f13();
FuzzerInjectionPoint(19);