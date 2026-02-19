
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
[f0,f0,-1,[f0,["f","f"],-9223372036854775808,"-256"],"o"];
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(7);
        delete v11[v11[v12]];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f10();
FuzzerInjectionPoint(11);
f10();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(13);
f10(f0, "f");
FuzzerInjectionPoint(14);